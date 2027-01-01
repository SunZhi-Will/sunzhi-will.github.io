import { ToolsIndexView, toolMetadata } from '@/components/tools/views';

export const dynamic = 'force-static';
export const metadata = toolMetadata('en');

export default function Page() {
  return <ToolsIndexView lang="en" />;
}
