import { HomePage } from '@/components/home/HomePage';
import { getHomePosts, homeMetadata } from '@/lib/home';

export const dynamic = 'force-static';
export const metadata = homeMetadata('en');

export default function Page() {
  return <HomePage posts={getHomePosts()} routeLang="en" />;
}
