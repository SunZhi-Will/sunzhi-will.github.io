// 留言與人數統計的後端（workers/blog-api）。沒設定網址時，相關畫面全部不顯示
const API_URL = (process.env.NEXT_PUBLIC_BLOG_API_URL ?? '').replace(/\/$/, '');

export const blogApiEnabled = API_URL !== '';

export type BlogComment = { id: string; name: string; body: string; isAuthor: boolean; createdAt: number };
export type CommentFailure = 'rate_limited' | 'invalid' | 'failed';

async function request<T>(path: string, body?: unknown): Promise<T> {
  // 不帶 content-type，瀏覽器會用 text/plain 送出，省掉一次 CORS 預檢
  const response = await fetch(`${API_URL}${path}`, {
    signal: AbortSignal.timeout(10_000),
    ...(body === undefined ? {} : { method: 'POST', body: JSON.stringify(body), keepalive: true }),
  });
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}

// 同一次造訪裡，每個網址只送一次，追蹤元件與文章頁的人數共用同一個結果
const views = new Map<string, Promise<number | null>>();

export function recordView(path: string, details: { referrer?: string; ref?: string } = {}): Promise<number | null> {
  if (!blogApiEnabled) return Promise.resolve(null);
  let pending = views.get(path);
  if (!pending) {
    pending = request<{ readers: number }>('/v1/view', { path, ...details }).then((data) => data.readers, () => null);
    views.set(path, pending);
  }
  return pending;
}

let allReaders: Promise<Record<string, number> | null> | undefined;

// 讀不到時回 null，和「有資料但還沒人看過」分開
export function fetchAllReaders(): Promise<Record<string, number> | null> {
  if (!blogApiEnabled) return Promise.resolve(null);
  allReaders ??= request<{ readers: Record<string, number> }>('/v1/readers').then((data) => data.readers, () => null);
  return allReaders;
}

export const fetchComments = (slug: string) =>
  request<{ comments: BlogComment[] }>(`/v1/comments?slug=${encodeURIComponent(slug)}`).then((data) => data.comments);

export async function postComment(comment: { slug: string; name: string; body: string; website: string }): Promise<CommentFailure | null> {
  try {
    await request('/v1/comments', comment);
    return null;
  } catch (error) {
    const status = error instanceof Error ? error.message : '';
    return status === '429' ? 'rate_limited' : status === '400' || status === '413' ? 'invalid' : 'failed';
  }
}
