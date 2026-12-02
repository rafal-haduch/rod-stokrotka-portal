import { SEO } from '@/config/seo';

import DecorativeLine from '@/components/layout/decorative-line';

import { investmentPostsDirectoryPath } from '@/features/blog/domain/blog-constants';
import { getPostsFromDirectory } from '@/features/blog/infrastructure/get-posts-from-directory';

import InvestmentsPostsSection from '@/app/(garden-info)/inwestycje/_components/investments-posts-section';

export const metadata = SEO.INVESTMENTS;

export default function InvestmentsPage() {
    const posts = getPostsFromDirectory(investmentPostsDirectoryPath);

    return (
        <>
            <h1>Inwestycje</h1>
            <DecorativeLine variant="forHeading" />
            <InvestmentsPostsSection posts={posts} />
        </>
    );
}
