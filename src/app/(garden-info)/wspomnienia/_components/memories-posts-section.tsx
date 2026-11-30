import { ROUTES } from '@/config/routes';

import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';
import AnimateOnView from '@/components/layout/animated-h2';

import { PostListItem } from '@/features/blog/domain/blog-types';
import PostsList from '@/features/blog/ui/posts-list';
import Buttons from '@/components/dev-only/buttons';

interface MemoriesSectionProps {
    posts: PostListItem[];
}

export default function MemoriesPostsSection({ posts }: MemoriesSectionProps) {
    return (
        <PageSection {...PAGE_SECTION_PRESETS.single} aria-labelledby="memories-post-title">
            <AnimateOnView className="h2-animate">
                <h2 id="memories-post-title">Historia z życia naszego ogrodu</h2>
            </AnimateOnView>
            <p className="text-center">
                Publikujemy tutaj pamiątkowe wpisy dotyczące różnych wydarzeń i historii związanych
                z naszy ogrodem.
            </p>
            <PostsList posts={posts} postBasePath={ROUTES.MEMORIES.path} />
        </PageSection>
    );
}
