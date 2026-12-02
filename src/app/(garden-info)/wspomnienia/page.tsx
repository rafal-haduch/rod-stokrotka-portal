import { SEO } from '@/config/seo';

import DecorativeLine from '@/components/layout/decorative-line';

import { memoriesPostsDirectoryPath } from '@/features/blog/domain/blog-constants';
import { getPostsFromDirectory } from '@/features/blog/infrastructure/get-posts-from-directory';

import MemoriesPostsSection from '@/app/(garden-info)/wspomnienia/_components/memories-posts-section';

export const metadata = SEO.MEMORIES;

export default function MemoriesPage() {
    const posts = getPostsFromDirectory(memoriesPostsDirectoryPath);

    return (
        <>
            <h1>Wspomnienia</h1>
            <DecorativeLine variant="forHeading" />
            <MemoriesPostsSection posts={posts} />
        </>
    );
}
