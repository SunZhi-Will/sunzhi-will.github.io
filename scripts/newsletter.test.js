// node --test scripts/newsletter.test.js。不會寄信，也不連外部服務
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const { findNewSlugs, waitUntilLive } = require('./send-newsletter-on-push');
const { maskEmail, maskText } = require('./send-newsletter');

test('只挑新文章：修改、補翻譯、改圖都不算', (t) => {
    const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'newsletter-'));
    t.after(() => fs.rmSync(cwd, { recursive: true }));
    const git = (...args) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', ...args], { cwd, encoding: 'utf8' }).trim();
    const write = (file, text) => {
        fs.mkdirSync(path.dirname(path.join(cwd, file)), { recursive: true });
        fs.writeFileSync(path.join(cwd, file), text);
    };
    const commit = () => (git('add', '-A'), git('commit', '-qm', 'x'), git('rev-parse', 'HEAD'));
    git('init', '-q');
    write('content/blog/old/article.zh-TW.mdx', 'a');
    const before = commit();
    write('content/blog/old/article.zh-TW.mdx', 'b');
    write('content/blog/old/article.en.mdx', 'c');
    write('content/blog/images-only/cover.png', 'd');
    const edited = commit();
    assert.deepEqual(findNewSlugs(before, edited, cwd), []);
    write('content/blog/new/article.zh-TW.mdx', 'e');
    assert.deepEqual(findNewSlugs(before, commit(), cwd), ['new']);
});

test('等到文章上線才繼續，逾時就報錯', async (t) => {
    let hits = 0;
    const server = http.createServer((request, response) => {
        hits += 1;
        response.statusCode = request.url === '/later' && hits >= 3 ? 200 : 404;
        response.end();
    });
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    t.after(() => server.close());
    const base = `http://127.0.0.1:${server.address().port}`;
    await waitUntilLive(`${base}/later`, { pollMs: 5, maxWaitMs: 2000 });
    assert.equal(hits, 3);
    await assert.rejects(waitUntilLive(`${base}/never`, { pollMs: 5, maxWaitMs: 30 }), /還沒上線/);
});

test('紀錄裡看不到完整信箱', () => {
    assert.equal(maskEmail('reader@example.com'), 're***@e***');
    assert.equal(maskText('550 <reader@example.com> rejected'), '550 <re***@e***> rejected');
    const source = fs.readFileSync(path.join(__dirname, 'send-newsletter.js'), 'utf8');
    assert.doesNotMatch(source, /console\.\w+\([^\n]*\$\{subscription\.email\}/);
});

test('Apps Script 會記下寄到哪一篇，並擋掉漏傳或不正常的代號', () => {
    const rows = [['Email', 'Types', 'Lang', 'SubscribedAt', 'Verified', 'VerifyToken', 'TokenExpiry', 'LastArticleSent'],
        ['reader@example.com', 'all', 'zh-TW', '', true, '', '', '']];
    const properties = new Map();
    const sheet = {
        getLastRow: () => rows.length,
        getLastColumn: () => 8,
        getDataRange: () => ({ getValues: () => rows }),
        getRange: (row, column) => ({ setValue: (value) => { rows[row - 1][column - 1] = value; } }),
    };
    const context = vm.createContext({
        Logger: { log() {} },
        SpreadsheetApp: { getActiveSpreadsheet: () => ({ getActiveSheet: () => sheet }) },
        PropertiesService: { getScriptProperties: () => ({ getProperty: (key) => properties.get(key) ?? null, setProperty: (key, value) => properties.set(key, value) }) },
        ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (text) => ({ setMimeType: () => JSON.parse(text) }) },
    });
    vm.runInContext(fs.readFileSync(path.join(__dirname, 'google-apps-script-example.js'), 'utf8'), context);
    const post = (slug) => {
        const parameter = { email: 'reader@example.com', action: 'update_last_article', lang: 'zh-TW', ...(slug === undefined ? {} : { article_slug: slug }) };
        return context.doPost({ parameter, postData: { contents: new URLSearchParams(parameter).toString() } });
    };
    assert.equal(post('2026-12-23-first').success, true);
    assert.equal(rows[1][7], '2026-12-23-first');
    assert.equal(post('2026-12-23-second').success, true);
    assert.equal(rows[1][7], '2026-12-23-second');
    for (const bad of [undefined, '', '=IMPORTXML("https://example.com")']) assert.equal(post(bad).success, false);
    assert.equal(rows[1][7], '2026-12-23-second');
});
