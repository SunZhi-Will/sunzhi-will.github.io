import type { Metadata } from 'next';
import { NotFoundPage } from '@/components/NotFoundPage';

export const metadata: Metadata = { title: { absolute: '找不到頁面 | Sun' }, robots: { index: false } };

export default function NotFound() {
  return <NotFoundPage />;
}
