'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { Menu, X } from 'lucide-react';

import { ROUTES } from '@/config/routes';

import SignOutButton from '@/features/auth/ui/sign-out-button';

import Drawer from '@/components/ui/drawer';
import { isAdminOrBoard } from '@/server/authorization/permissions';
import { cn } from '@/lib/cn';

export default function AccountNav() {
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

    const hasAccessToPanel = isAdminOrBoard(data.user.role);

    return (
        <header
            aria-label="Nawigacja konta działkowca"
            className="bg-background-primary mx-auto flex min-h-18 max-w-7xl px-2 pt-4"
        >
            <nav className="from-surface-gradient-from to-surface-gradient-to border-surface-border mx-auto hidden w-fit rounded-3xl border-3 bg-linear-to-br p-4 sm:flex sm:px-8 md:px-4">
                <ul
                    className={cn(
                        'grid grid-cols-2 gap-4',
                        hasAccessToPanel ? 'md:grid-cols-4' : 'md:grid-cols-3'
                    )}
                >
                    <li>
                        <Link
                            href={ROUTES.MY_ACCOUNT.path}
                            className="btn btn-outline btn-md w-full"
                        >
                            {ROUTES.MY_ACCOUNT.label}
                        </Link>
                    </li>
                    <Link href={ROUTES.MY_PAYMENTS.path} className="btn btn-outline btn-md w-full">
                        {ROUTES.MY_PAYMENTS.label}
                    </Link>
                    {hasAccessToPanel && (
                        <li>
                            <Link
                                href={ROUTES.PANEL.path}
                                title="Panel zarządu"
                                className="btn btn-md btn-outline w-full"
                            >
                                {ROUTES.PANEL.label}
                            </Link>
                        </li>
                    )}
                    <li>
                        <SignOutButton variant="outline" className="w-full" />
                    </li>
                </ul>
            </nav>
            <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="btn btn-primary btn-md sm:hidden"
            >
                Nawigacja konta <Menu />
            </button>
            <Drawer
                isOpen={isMobileMenuOpen}
                onClose={() => setIsMobileMenuOpen(false)}
                side="left"
                panelClassName="max-h-1/2 my-auto bg-transition"
                lockScroll={false}
                showOverlay={false}
                showCloseButton={false}
                closeOnOverlayClick={false}
                closeOnEscape={false}
            >
                <nav className="from-surface-gradient-from to-surface-gradient-to border-surface-border ml-2 flex h-100 w-fit flex-col gap-4 rounded-lg border-3 bg-linear-to-br p-4 sm:px-8 md:px-4">
                    <button
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-foreground-brand-secondary-accent btn ml-auto"
                    >
                        <X />
                    </button>
                    <ul className="flex flex-col gap-4">
                        <li>
                            <Link
                                href={ROUTES.MY_ACCOUNT.path}
                                className="btn btn-outline btn-md w-full"
                            >
                                {ROUTES.MY_ACCOUNT.label}
                            </Link>
                        </li>
                        <Link
                            href={ROUTES.MY_PAYMENTS.path}
                            className="btn btn-outline btn-md w-full"
                        >
                            {ROUTES.MY_PAYMENTS.label}
                        </Link>
                        {hasAccessToPanel && (
                            <li>
                                <Link
                                    href={ROUTES.PANEL.path}
                                    title="Panel zarządu"
                                    className="btn btn-md btn-outline w-full"
                                >
                                    {ROUTES.PANEL.label}
                                </Link>
                            </li>
                        )}
                        <li>
                            <SignOutButton variant="outline" className="w-full" />
                        </li>
                    </ul>
                </nav>
            </Drawer>
        </header>
    );
}
