import { ToolsIndexView, toolMetadata } from '@/components/tools/views';

export const dynamic = 'force-static';
export const metadata = toolMetadata('zh-TW');

export default function Page() {
  return <ToolsIndexView lang="zh-TW" />;
}
