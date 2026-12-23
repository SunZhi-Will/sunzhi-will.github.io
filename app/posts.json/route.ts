import { getAllPosts } from '@/lib/blog';

export const dynamic = 'force-static';

// 部落格後台用的文章清單：標題、日期、封面
export function GET() {
  return Response.json(
    getAllPosts().map(({ slug, title, date, coverImage, coverImageDisplay }) => ({
      slug,
      title,
      date,
      cover: coverImageDisplay ?? coverImage ?? null,
    }))
  );
}
