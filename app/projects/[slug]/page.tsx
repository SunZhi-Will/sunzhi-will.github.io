import { ProjectPageView } from '@/components/projects/views';
import { getProjectSlugs, projectMetadata } from '@/lib/projects';

export const dynamic = 'force-static';
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => getProjectSlugs().map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  return projectMetadata((await params).slug, 'zh-TW');
}

export default async function Page({ params }: Props) {
  return <ProjectPageView lang="zh-TW" slug={(await params).slug} />;
}
