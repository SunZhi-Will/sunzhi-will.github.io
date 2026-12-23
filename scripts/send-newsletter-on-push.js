// push 之後寄電子報。只寄「這次新增」的文章，修改舊文章不會重寄，
// 而且會等文章真的上線才寄，讀者點信裡的連結不會看到 404。
const { execFileSync } = require('child_process');
const fs = require('fs');

const ARTICLE_PATTERN = /^content\/blog\/([^/]+)\/article\.[^/]+\.mdx$/;
const POLL_MS = 20_000;
const MAX_WAIT_MS = 30 * 60_000;

const git = (args, cwd) => execFileSync('git', args, { cwd, encoding: 'utf8' });

const slugsAt = (ref, cwd) =>
    new Set(
        git(['ls-tree', '-r', '-z', '--name-only', ref, '--', 'content/blog'], cwd)
            .split('\0')
            .map((file) => file.match(ARTICLE_PATTERN)?.[1])
            .filter(Boolean)
    );

/** 推送後才出現的文章。替舊文章補上另一種語言不算新文章 */
function findNewSlugs(before, after, cwd = process.cwd()) {
    const known = slugsAt(before, cwd);
    return [...slugsAt(after, cwd)].filter((slug) => !known.has(slug));
}

function readPushRange() {
    const event = JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
    if (!event.before || !event.after || /^0+$/.test(event.before)) {
        throw new Error('讀不到推送前後的版本，無法判斷哪些是新文章');
    }
    return event;
}

// 手動執行時寄指定的那一篇，push 觸發時寄新增的文章
function slugsToSend() {
    const manual = process.env.NEWSLETTER_SLUG?.trim();
    if (manual) {
        if (!slugsAt('HEAD').has(manual)) throw new Error(`找不到文章：${manual}`);
        return [manual];
    }
    const { before, after } = readPushRange();
    return findNewSlugs(before, after);
}

async function waitUntilLive(url, { pollMs = POLL_MS, maxWaitMs = MAX_WAIT_MS } = {}) {
    const deadline = Date.now() + maxWaitMs;
    for (;;) {
        const status = await fetch(url, { signal: AbortSignal.timeout(15_000) }).then((response) => response.status, () => 0);
        if (status === 200) return;
        if (Date.now() + pollMs > deadline) throw new Error(`等了 ${Math.round(maxWaitMs / 60_000)} 分鐘，文章還沒上線：${url}`);
        await new Promise((resolve) => setTimeout(resolve, pollMs));
    }
}

async function main() {
    const slugs = slugsToSend();
    if (slugs.length === 0) {
        console.log('這次沒有新增文章，不寄電子報。');
        return;
    }

    const { sendNewsletter } = require('./send-newsletter');
    const blogUrl = process.env.BLOG_URL || 'https://sunzhi-will.github.io';
    for (const slug of slugs) {
        try {
            console.log(`等待文章上線：${slug}`);
            await waitUntilLive(`${blogUrl}/blog/${slug}`);
            await sendNewsletter(slug);
        } catch (error) {
            console.error(`${slug} 沒有寄出：${error.message}`);
            process.exitCode = 1;
        }
    }
}

if (require.main === module) {
    main().catch((error) => {
        console.error(`沒有寄出任何信：${error.message}。需要寄的話，到 Actions 手動執行 Auto Send Newsletter on Push，填入文章 slug。`);
        process.exit(1);
    });
}

module.exports = { findNewSlugs, waitUntilLive };
