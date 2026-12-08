'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { Menu, SquareArrowLeft, X } from 'lucide-react';

import { ROUTES } from '@/config/routes';
import Drawer from '@/components/ui/drawer';

export function PanelNav() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const { data } = useSession();

    // Closed mobile menu at lg break point.
    useEffect(() => {
        const mediaQuery = window.matchMedia('(min-width: 640px)');

        const handleChange = (e: MediaQueryListEvent) => {
            if (e.matches) {
                setIsMobileMenuOpen(false);
            }
        };

        mediaQuery.addEventListener('change', handleChange);

        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    if (!data?.user) return null;

    return (
        <header
            aria-label="Nawigacja konta działkowca"
            className="bg-background-primary px-4 pt-4 md:h-svh md:w-fit"
        >
            <nav className="from-surface-gradient-from to-surface-gradient-to border-surface-border hidden h-fit w-fit rounded-3xl border-3 bg-linear-to-br p-4 sm:flex-col md:flex md:px-4 lg:px-8">
                <p className="text-surface-content mb-4 text-center font-semibold">
                    Menu panelu zarządzania
                </p>
                <ul className="flex flex-col gap-3 lg:gap-4">
                    <li>
                        <Link href={ROUTES.PANEL.path} className="btn btn-outline btn-md w-full">
                            Info
                        </Link>
                    </li>
                    <li>
                        <Link
                            href={ROUTES.PANEL_DASHBOARD.path}
                            className="btn btn-outline btn-md w-full"
                        >
                            {ROUTES.PANEL_DASHBOARD.label}
                        </Link>
                    </li>
                    <li>
                        <Link
                            href={ROUTES.PANEL_USERS.path}
                            className="btn btn-outline btn-md w-full"
                        >
                            {ROUTES.PANEL_USERS.label}
                        </Link>
                    </li>
                    <li>
                        <Link
                            href={ROUTES.PANEL_PLOTS.path}
                            className="btn btn-outline btn-md w-full"
                        >
                            {ROUTES.PANEL_PLOTS.label}
                        </Link>
                    </li>
                    <li>
                        <Link
                            href={ROUTES.PANEL_FEES.path}
                            className="btn btn-outline btn-md w-full"
                        >
                            {ROUTES.PANEL_FEES.label}
                        </Link>
                    </li>
                    <li>
                        <Link
                            href={ROUTES.PANEL_PAYMENTS.path}
                            className="btn btn-outline btn-md w-full"
                        >
                            {ROUTES.PANEL_PAYMENTS.label}
                        </Link>
                    </li>
                    <li>
                        <Link
                            href={ROUTES.PANEL_DOCUMENTS.path}
                            className="btn btn-outline btn-md w-full"
                        >
                            {ROUTES.PANEL_DOCUMENTS.label}
                        </Link>
                    </li>
                    <li>
                        <Link
                            href={ROUTES.MY_ACCOUNT.path}
                            className="btn btn-outline btn-md w-full"
                        >
                            Wyjdź z panelu
                            <SquareArrowLeft />
                        </Link>
                    </li>
                </ul>
            </nav>
            <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="btn btn-primary btn-md md:hidden"
            >
                Nawigacja panelu <Menu />
            </button>
            <Drawer
                open={isMobileMenuOpen}
                onClose={() => setIsMobileMenuOpen(false)}
                side="left"
                size="small"
                panelClassName="h-fit my-auto w-fit bg-transition min-w-0"
            >
                <nav className="from-surface-gradient-from to-surface-gradient-to border-surface-border ml-2 flex h-fit w-fit flex-col gap-4 rounded-lg border-3 bg-linear-to-br p-4">
                    <div className="flex">
                        <p className="text-surface-content font-bold">Menu</p>
                        <button
                            title="Zamknij mobilne menu nawigacyjne panelu"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-foreground-brand-secondary-accent btn ml-auto"
                        >
                            <X />
                        </button>
                    </div>
                    <ul className="flex flex-col gap-4">
                        <li>
                            <Link
                                href={ROUTES.PANEL.path}
                                className="btn btn-outline btn-md w-full"
                            >
                                Info
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={ROUTES.PANEL_DASHBOARD.path}
                                className="btn btn-outline btn-md w-full"
                            >
                                {ROUTES.PANEL_DASHBOARD.label}
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={ROUTES.PANEL_USERS.path}
                                className="btn btn-outline btn-md w-full"
                            >
                                {ROUTES.PANEL_USERS.label}
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={ROUTES.PANEL_PLOTS.path}
                                className="btn btn-outline btn-md w-full"
                            >
                                {ROUTES.PANEL_PLOTS.label}
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={ROUTES.PANEL_FEES.path}
                                className="btn btn-outline btn-md w-full"
                            >
                                {ROUTES.PANEL_FEES.label}
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={ROUTES.PANEL_PAYMENTS.path}
                                className="btn btn-outline btn-md w-full"
                            >
                                {ROUTES.PANEL_PAYMENTS.label}
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={ROUTES.PANEL_DOCUMENTS.path}
                                className="btn btn-outline btn-md w-full"
                            >
                                {ROUTES.PANEL_DOCUMENTS.label}
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={ROUTES.MY_ACCOUNT.path}
                                className="btn btn-outline btn-md w-full"
                            >
                                Wyjdź z panelu
                                <SquareArrowLeft />
                            </Link>
                        </li>
                    </ul>
                </nav>
            </Drawer>
        </header>
    );
}
