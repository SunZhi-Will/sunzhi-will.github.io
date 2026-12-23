'use client'

import { useEffect, useId, useState, type FormEvent } from 'react';
import { blogApiEnabled, fetchComments, postComment, type BlogComment, type CommentFailure } from '@/lib/blog-api';
import type { Lang } from '@/types';

const NAME_KEY = 'comment-name';
const MAX_BODY = 2000;

const copy = {
  'zh-TW': {
    title: '留言',
    intro: '不用登入。留言會先由我看過再公開。',
    empty: '還沒有留言，來當第一個。',
    loadFailed: '留言暫時載入不了，請稍後再重新整理。',
    author: '作者',
    name: '怎麼稱呼你',
    body: '想說的話',
    submit: '送出留言',
    submitting: '送出中',
    done: '收到了，謝謝你。我看過之後就會公開。',
    another: '再寫一則',
    errors: {
      missing: '請填寫稱呼，以及至少兩個字的內容。',
      rate_limited: '留言太頻繁了，請過幾分鐘再試。',
      invalid: '內容送不出去，請檢查稱呼與留言長度。',
      failed: '沒有送出成功，內容還在，請再試一次。',
    },
  },
  en: {
    title: 'Comments',
    intro: 'No sign-in needed. I read each comment before it appears.',
    empty: 'No comments yet. Be the first.',
    loadFailed: 'Comments could not be loaded. Please refresh in a moment.',
    author: 'Author',
    name: 'Your name',
    body: 'Your comment',
    submit: 'Post comment',
    submitting: 'Sending',
    done: 'Got it, thank you. It will appear once I have read it.',
    another: 'Write another',
    errors: {
      missing: 'Please add your name and at least two characters.',
      rate_limited: 'Too many comments. Please try again in a few minutes.',
      invalid: 'That could not be posted. Please check the length of your name and comment.',
      failed: 'That did not go through. Your text is still here, so please try again.',
    },
  },
};

const FIELD = 'mt-2 w-full rounded-xl border border-line-strong bg-surface-raised px-4 text-base text-fg outline-none transition-colors hover:border-fg/40 focus:border-action';

export function CommentSection({ postSlug, lang }: { postSlug: string; lang: Lang }) {
  const t = copy[lang === 'zh-TW' ? 'zh-TW' : 'en'];
  const id = useId();
  const [comments, setComments] = useState<BlogComment[] | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [name, setName] = useState('');
  const [body, setBody] = useState('');
  const [website, setWebsite] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState<CommentFailure | 'missing' | null>(null);

  useEffect(() => {
    if (!blogApiEnabled) return;
    let active = true;
    setComments(null);
    setLoadFailed(false);
    fetchComments(postSlug).then(
      (list) => active && setComments(list),
      () => active && setLoadFailed(true)
    );
    return () => {
      active = false;
    };
  }, [postSlug]);

  useEffect(() => {
    try {
      setName(localStorage.getItem(NAME_KEY) ?? '');
    } catch {
      // 無痕模式可能讀不到，留空即可
    }
  }, []);

  if (!blogApiEnabled) return null;

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (state === 'sending') return;
    if (!name.trim() || body.trim().length < 2) {
      setError('missing');
      return;
    }
    setError(null);
    setState('sending');
    const failure = await postComment({ slug: postSlug, name: name.trim(), body: body.trim(), website });
    if (failure) {
      setError(failure);
      setState('idle');
      return;
    }
    try {
      localStorage.setItem(NAME_KEY, name.trim());
    } catch {
      // 存不了就下次重填
    }
    setBody('');
    setState('done');
  };

  return (
    <section aria-labelledby={`${id}-title`} className="border-t border-line pt-10">
      <h2 id={`${id}-title`} className="text-2xl font-semibold tracking-tight text-fg">
        {t.title}
        {comments && comments.length > 0 && <span className="ml-2 font-geist-mono text-base font-medium text-fg-muted">{comments.length}</span>}
      </h2>
      <p className="mt-2 text-base text-fg-muted">{t.intro}</p>

      {loadFailed && <p role="alert" className="mt-6 text-base text-fg-body">{t.loadFailed}</p>}
      {comments?.length === 0 && <p className="mt-6 text-base text-fg-body">{t.empty}</p>}
      {comments && comments.length > 0 && (
        <ul className="mt-6">
          {comments.map((comment) => (
            <li key={comment.id} className="border-t border-line py-5 first:border-t-0">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <span className="break-all font-semibold text-fg">{comment.name}</span>
                {comment.isAuthor && <span className="rounded-md bg-action px-2 py-0.5 text-xs font-semibold text-action-on">{t.author}</span>}
                <time dateTime={new Date(comment.createdAt).toISOString()} className="text-fg-muted">
                  {new Date(comment.createdAt).toLocaleDateString(lang === 'zh-TW' ? 'zh-TW' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </time>
              </p>
              <p className="mt-2 whitespace-pre-wrap text-base leading-relaxed text-fg-body [overflow-wrap:anywhere]">{comment.body}</p>
            </li>
          ))}
        </ul>
      )}

      {state === 'done' ? (
        <div role="status" className="mt-6 rounded-xl border border-line bg-surface p-5">
          <p className="text-base text-fg">{t.done}</p>
          <button type="button" onClick={() => setState('idle')} className="mt-3 text-sm font-medium text-fg-muted underline underline-offset-4 hover:text-brand-text">
            {t.another}
          </button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="mt-6 max-w-xl space-y-5">
          <label className="block text-sm font-medium text-fg">
            {t.name}
            <input type="text" name="name" autoComplete="nickname" maxLength={40} value={name} onChange={(e) => setName(e.target.value)} className={`${FIELD} h-12`} />
          </label>
          <label className="block text-sm font-medium text-fg">
            {t.body}
            <textarea name="comment" rows={4} maxLength={MAX_BODY} value={body} onChange={(e) => setBody(e.target.value)} className={`${FIELD} resize-y py-3 leading-relaxed`} />
          </label>
          {/* 陷阱欄位：真人看不到，填了就是機器人 */}
          <div aria-hidden="true" className="hidden">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
          </div>
          {error && <p role="alert" className="text-sm font-medium text-danger">{t.errors[error]}</p>}
          <button
            type="submit"
            disabled={state === 'sending'}
            className="inline-flex h-12 items-center rounded-xl bg-action px-7 text-base font-semibold text-action-on transition-colors hover:bg-action/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:cursor-wait"
          >
            {state === 'sending' ? t.submitting : t.submit}
          </button>
        </form>
      )}
    </section>
  );
}
