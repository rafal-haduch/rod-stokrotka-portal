import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';
import AnimateOnView from '@/components/layout/animated-h2';

import { recommendedSites } from '@/content/recommended-sites';

export default function RecommendedWebsitesSection() {
    return (
        <PageSection aria-labelledby="recommended-websites-title" {...PAGE_SECTION_PRESETS.first}>
            <AnimateOnView className="h2-animate">
                <h2 id="recommended-websites-title" className="h3">
                    Polecane strony
                </h2>
            </AnimateOnView>
            <ul className="space-y-6 pt-4 text-center sm:space-y-4">
                {recommendedSites.map((item) => (
                    <li key={item.name}>
                        <p>
                            {item.name}:{' '}
                            <a
                                href={item.url}
                                className="link-visible inline-block whitespace-nowrap"
                                target="blank"
                            >
                                {item.linkContext}
                            </a>
                        </p>
                    </li>
                ))}
            </ul>
        </PageSection>
    );
}
