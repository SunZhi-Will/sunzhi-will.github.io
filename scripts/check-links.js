// 檢查專案資料裡的對外連結，並和 data/link-status.ts 的紀錄比對。只讀取，不修改任何檔案。
//   npm run check:links
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const projectsDir = path.join(root, 'data/translations/projects');
const status = fs.readFileSync(path.join(root, 'data/link-status.ts'), 'utf8');
const listOf = (name) => {
  const block = status.match(new RegExp(`${name}(?:: string\\[\\])? = \\[([\\s\\S]*?)\\]`));
  return [...block[1].matchAll(/'([^']+)'/g)].map((match) => match[1]);
};
const privateRepos = listOf('PRIVATE_REPOS');
const offlineHosts = listOf('OFFLINE_HOSTS');

const urls = new Set();
for (const file of fs.readdirSync(projectsDir)) {
  const source = fs.readFileSync(path.join(projectsDir, file), 'utf8');
  for (const match of source.matchAll(/(?:link|demo|ios|android|site|source|href): ["'](https?:[^"']+)["']/g)) urls.add(match[1]);
}

const isHidden = (href) => {
  const url = new URL(href);
  const [owner, repo] = url.pathname.toLowerCase().split('/').filter(Boolean);
  return offlineHosts.includes(url.hostname) || (url.hostname === 'github.com' && owner === 'sunzhi-will' && privateRepos.includes(repo));
};

async function check(href) {
  try {
    const response = await fetch(href, { redirect: 'follow', signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'Mozilla/5.0' } });
    return response.status;
  } catch (error) {
    return error.name === 'TimeoutError' ? 'timeout' : 'error';
  }
}

async function main() {
  const queue = [...urls];
  let problems = 0;
  const worker = async () => {
    while (queue.length) {
      const href = queue.shift();
      const code = await check(href);
      const alive = code === 200;
      if (!alive && !isHidden(href)) {
        problems += 1;
        console.log(`✗ ${code} ${href}\n  訪客打不開，請修好或加進 data/link-status.ts`);
      } else if (alive && isHidden(href)) {
        console.log(`↑ ${code} ${href}\n  已經恢復，可以從 data/link-status.ts 移除`);
      }
    }
  };
  await Promise.all(Array.from({ length: 8 }, worker));
  console.log(`檢查 ${urls.size} 個連結，${problems} 個需要處理`);
  process.exitCode = problems ? 1 : 0;
}

main();
