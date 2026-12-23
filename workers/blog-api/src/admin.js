// 站長頁：審留言、看人數。用 Google 登入，登入狀態是 HttpOnly cookie，網頁程式讀不到。
// 所有資料都用 textContent 放進畫面，留言內容不會被當成 HTML 執行
export const adminHtml = (clientId) => `<!doctype html>
<html lang="zh-Hant-TW"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>部落格後台</title>
<style>
:root{color-scheme:dark}*{box-sizing:border-box}
body{margin:0;background:#0a0a0a;color:#e4e4e7;font:16px/1.7 -apple-system,BlinkMacSystemFont,'PingFang TC','Microsoft JhengHei',sans-serif}
main{max-width:960px;margin:auto;padding:32px 20px 80px}h1{font-size:28px;color:#fff;margin:0}h2{font-size:20px;color:#fff;margin:48px 0 12px}
button,input,textarea,select{font:inherit;color:inherit;background:#111113;border:1px solid #3f3f46;border-radius:10px;padding:8px 14px}
button{cursor:pointer}button:hover{border-color:#fff}button.primary{background:#facc15;border-color:#facc15;color:#0a0a0a;font-weight:600}
:focus-visible{outline:2px solid #facc15;outline-offset:2px}
.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}.actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.item{border-top:1px solid #27272a;padding:18px 0}.meta{font-size:14px}.meta b{color:#fff}.text{white-space:pre-wrap;overflow-wrap:anywhere;margin:6px 0 0}
table{width:100%;border-collapse:collapse}th,td{text-align:right;padding:8px 0;border-top:1px solid #27272a;font-variant-numeric:tabular-nums}th:first-child,td:first-child{text-align:left;overflow-wrap:anywhere;padding-right:16px}th{font-weight:500;font-size:14px}
textarea{width:100%;min-height:80px;margin-top:10px}#bars{display:flex;align-items:flex-end;gap:2px;height:140px;border-bottom:1px solid #3f3f46}#bars div{flex:1;background:#facc15;min-height:1px;border-radius:2px 2px 0 0}
.big{font-size:40px;font-weight:600;color:#fff;line-height:1.2}#google{color-scheme:light;display:inline-block}[hidden]{display:none!important}
</style></head><body><main>
<div id="login" hidden><h1>部落格後台</h1><p>只有站長的 Google 帳號可以進入。</p><div id="google"></div></div>
<p id="message" role="alert"></p>
<div id="app" hidden>
<div class="row"><h1>部落格後台</h1><div class="actions" style="margin:0"><select id="days" aria-label="統計期間"><option value="7">近 7 天</option><option value="30" selected>近 30 天</option><option value="90">近 90 天</option><option value="365">近一年</option></select><button id="logout" type="button">登出</button></div></div>
<h2>待確認留言</h2><div id="pending"></div>
<h2>人數</h2><p class="big" id="total"></p><p id="totalNote"></p><div id="bars" role="img" aria-label="每日人次"></div>
<h2>熱門頁面</h2><table><thead><tr><th>頁面</th><th>人次</th><th>瀏覽</th></tr></thead><tbody id="pages"></tbody></table>
<h2>從哪裡來</h2><table><thead><tr><th>來源</th><th>次數</th></tr></thead><tbody id="sources"></tbody></table>
<h2>已公開留言</h2><div id="approved"></div></div>
</main><script>
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n};
const api=async(query,body)=>{const r=await fetch('/admin/api'+query,{method:body?'POST':'GET',headers:{'content-type':'application/json'},body:body&&JSON.stringify(body)});if(r.status===401){showLogin();throw Error('')}if(!r.ok)throw Error('操作失敗，請再試一次');return r.json()};
const act=async body=>{try{await api('',body);await load()}catch(e){$('message').textContent=e.message}};
const button=(label,fn,cls)=>{const b=el('button',label,cls);b.type='button';b.onclick=fn;return b};
function comment(c,pending){const box=el('div',null,'item');const meta=el('div',null,'meta');meta.append(el('b',c.name),'　'+new Date(c.created_at).toLocaleString('zh-TW')+'　'+c.slug);const actions=el('div',null,'actions');
if(pending)actions.append(button('公開',()=>act({action:'approve',id:c.id}),'primary'));
if(!c.is_author)actions.append(button(pending?'公開並回覆':'回覆',()=>{if(box.querySelector('textarea'))return;const t=el('textarea');t.setAttribute('aria-label','回覆內容');box.append(t,button('送出回覆',async()=>{if(!t.value.trim())return;if(pending)await api('',{action:'approve',id:c.id});await act({action:'reply',slug:c.slug,body:t.value})},'primary'));t.focus()}));
actions.append(button('刪除',()=>confirm('刪除這則留言？無法復原。')&&act({action:'delete',id:c.id})));box.append(meta,el('p',c.body,'text'),actions);return box}
const fill=(id,rows,make,empty)=>$(id).replaceChildren(...(rows.length?rows.map(make):[empty()]));
const line=cells=>{const r=el('tr');cells.forEach(c=>r.append(el('td',c)));return r};
async function load(){const d=await api('?days='+$('days').value);$('login').hidden=true;$('app').hidden=false;$('message').textContent='';
fill('pending',d.pending,c=>comment(c,true),()=>el('p','沒有待確認的留言。'));fill('approved',d.approved,c=>comment(c,false),()=>el('p','還沒有公開的留言。'));
const sum=d.daily.reduce((n,x)=>n+x.visitors,0);$('total').textContent=sum.toLocaleString()+' 人次';$('totalNote').textContent='同一人同一天只算一次，隔天再來會再算一次。';
const by=new Map(d.daily.map(x=>[x.day,x.visitors])),n=+$('days').value,max=Math.max(1,...by.values()),start=Date.parse(d.since);
$('bars').replaceChildren(...Array.from({length:n},(_,i)=>{const day=new Date(start+i*864e5).toISOString().slice(0,10),v=by.get(day)||0,b=el('div');b.style.height=v/max*100+'%';b.title=day+'：'+v+' 人次';return b}));
const none=k=>()=>line(['還沒有資料',...Array(k).fill('')]);fill('pages',d.pages,p=>line([p.path,p.visitors,p.views]),none(2));
const names={direct:'直接開啟或無法判斷',newsletter:'電子報'};fill('sources',d.sources,s=>line([names[s.source]||s.source,s.visits]),none(1))}
function showLogin(){$('app').hidden=true;$('login').hidden=false}
const start=()=>load().catch(e=>{$('message').textContent=e.message});
async function signIn(r){const res=await fetch('/admin/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({credential:r.credential})});if(res.ok)start();else $('message').textContent=res.status===403?'這個 Google 帳號不是站長，不能進入。':'登入失敗，請再試一次。'}
window.googleReady=()=>{google.accounts.id.initialize({client_id:${JSON.stringify(clientId ?? '')},callback:signIn});google.accounts.id.renderButton($('google'),{theme:'filled_black',size:'large',text:'signin_with',locale:'zh-TW'})};
$('logout').onclick=async()=>{await fetch('/admin/logout',{method:'POST'});location.reload()};$('days').onchange=start;start();
</script><script src="https://accounts.google.com/gsi/client" async onload="googleReady()"></script></body></html>`;
