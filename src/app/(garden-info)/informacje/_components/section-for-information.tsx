import type { ReactNode } from 'react';

import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';

interface SectionForInformationProps {
    id?: string;
    ariaLabelledBy: string;
    className?: string;
    children: ReactNode;
}

/**
 * Layout wrapper for informational sections on the Information page.
 * Wraps `PageSection` with the page's shared spacing and content styles.
 */
export default function SectionForInformation({
    id,
    ariaLabelledBy,
    className,
    children,
}: SectionForInformationProps) {
    return (
        <PageSection
            {...PAGE_SECTION_PRESETS.between}
            id={id}
            aria-labelledby={ariaLabelledBy}
            className={className}
        >
            <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-justify">
                {children}
            </div>
        </PageSection>
    );
}
