'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

import { cn } from '@/shared/utils/cn';
import { ROUTES } from '@/config/routes';
import { FULL_SITE_NAME } from '@/data/site';

import SeasonalThemesToggle from '@/features/theme/ui/themes-toggle';
import ThemesSelectorModal from '@/features/theme/ui/themes-selector-modal';

export default function Footer() {
    const startYear = 2025;
    const [yearDisplay, setYearDisplay] = useState(`${startYear}`);

    useEffect(() => {
        const currentYear = new Date().getFullYear();
        setYearDisplay(currentYear > startYear ? `${startYear}–${currentYear}` : `${startYear}`);
    }, []);

    return (
        <footer className="from-footer-gradient-from to-footer-gradient-to border-footer-border text-content-on-footer border-t-4 bg-linear-to-t px-4 py-12 text-lg">
            <div className="gap-y-8 contain-layout">
                {/* --- First Row --- */}
                <div
                    className={cn(
                        'mx-auto mb-4 flex max-w-5xl flex-col items-center justify-between md:flex-row',
                        'gap-2 px-4'
                    )}
                >
                    {/* Privacy Policy */}
                    <Link
                        href={ROUTES.PRIVACY_POLICY.path}
                        className={cn(
                            'text-theme-txt hover:text-theme-txt-h hover:underline',
                            'order-2 md:order-1'
                        )}
                    >
                        {ROUTES.PRIVACY_POLICY.label}
                    </Link>

                    {/* Author */}
                    <p className="order-3 md:order-3">Realizacja: Rafał Haduch</p>
                </div>
                {/* --- Second Row --- */}
                <div>
                    <p className="text-center text-lg">
                        © {yearDisplay} {FULL_SITE_NAME}.
                    </p>
                </div>
            </div>
        </footer>
    );
}
