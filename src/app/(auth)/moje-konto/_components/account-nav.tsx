'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { MenuIcon, XIcon } from 'lucide-react';

import { cn } from '@/lib/cn';
import { ACCOUNT_NAV_ITEMS, ROUTES } from '@/config/routes';
import Drawer from '@/components/ui/drawer';
import { isAdminOrBoard } from '@/server/authorization/permissions';

import SignOutButton from '@/features/auth/ui/sign-out-button';

export default function AccountNav() {
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const { data } = useSession();

    // Closed mobile menu at `lg` Tailwind breakpoint.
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
            {/* --- Desktop Nav --- */}
            <nav className="from-surface-gradient-from to-surface-gradient-to border-surface-border mx-auto hidden w-fit rounded-3xl border-3 bg-linear-to-br p-4 sm:flex sm:px-8 md:px-4">
                <ul
                    className={cn(
                        'grid grid-cols-2 gap-4',
                        hasAccessToPanel ? 'md:grid-cols-4' : 'md:grid-cols-3'
                    )}
                >
                    {ACCOUNT_NAV_ITEMS.map((item) => (
                        <li key={item.path}>
                            <Link
                                href={item.path}
                                className={cn(
                                    `btn btn-md w-full`,
                                    pathname === item.path ? 'btn-primary' : 'btn-outline'
                                )}
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                    {hasAccessToPanel && (
                        <li>
                            <Link
                                href={ROUTES.PANEL.path}
                                title="Panel zarządu"
                                className="btn btn-md btn-outline w-full"
                            >
                                Panel zarządzania
                            </Link>
                        </li>
                    )}
                    <li>
                        <SignOutButton variant="outline" className="w-full" />
                    </li>
                </ul>
            </nav>
            {/* --- Hamburger Button --- */}
            <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="btn btn-primary btn-md sm:hidden"
            >
                Nawigacja konta <MenuIcon />
            </button>
            {/* --- Mobile Nav --- */}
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
                        <XIcon />
                    </button>
                    <ul className="flex flex-col gap-4">
                        {ACCOUNT_NAV_ITEMS.map((item) => (
                            <li key={item.path}>
                                <Link
                                    href={item.path}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={cn(
                                        `btn btn-md w-full`,
                                        pathname === item.path ? 'btn-primary' : 'btn-outline'
                                    )}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                        {hasAccessToPanel && (
                            <li>
                                <Link
                                    href={ROUTES.PANEL.path}
                                    title="Panel zarządu"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="btn btn-md btn-outline w-full"
                                >
                                    Panel zarządzania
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
