import { ToolPageView, toolMetadata, toolParams } from '@/components/tools/views';

type Props = { params: Promise<{ slug: string }> };

export const dynamic = 'force-static';
export const dynamicParams = false;
export const generateStaticParams = toolParams;

export async function generateMetadata({ params }: Props) {
  return toolMetadata('en', (await params).slug);
}

export default async function Page({ params }: Props) {
  return <ToolPageView lang="en" slug={(await params).slug} />;
}
