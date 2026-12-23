import { ProjectsIndexView } from '@/components/projects/views';
import { projectsIndexMetadata } from '@/lib/projects';

export const dynamic = 'force-static';
export const metadata = projectsIndexMetadata('zh-TW');

export default function Page() {
  return <ProjectsIndexView lang="zh-TW" />;
}
