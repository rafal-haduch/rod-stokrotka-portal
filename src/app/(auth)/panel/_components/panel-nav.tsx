'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { MenuIcon, SquareArrowLeftIcon, XIcon } from 'lucide-react';

import { cn } from '@/lib/cn';
import { PANEL_NAV_ITEMS, ROUTES } from '@/config/routes';
import Drawer from '@/components/ui/drawer';

export function PanelNav() {
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const { data: session } = useSession();

    // Closed mobile menu at lg break point.
    useEffect(() => {
        const mediaQuery = window.matchMedia('(min-width: 1024px)');

        const handleChange = (e: MediaQueryListEvent) => {
            if (e.matches) {
                setIsMobileMenuOpen(false);
            }
        };

        mediaQuery.addEventListener('change', handleChange);

        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    if (!session?.user) return null;

    return (
        <header
            aria-label="Nawigacja konta działkowca"
            className="bg-background-primary px-4 pt-4 lg:h-svh lg:w-fit"
        >
            {/* --- Desktop Nav --- */}
            <nav className="from-surface-gradient-from to-surface-gradient-to border-surface-border hidden h-fit w-fit rounded-3xl border-3 bg-linear-to-br p-4 sm:flex-col lg:flex lg:px-8">
                <p className="text-surface-content mb-4 text-center font-semibold">
                    Menu panelu zarządzania
                </p>
                <ul className="flex flex-col gap-3 lg:gap-4">
                    {PANEL_NAV_ITEMS.map((item) => (
                        <li key={item.path}>
                            <Link
                                href={item.path}
                                className={cn(
                                    'btn btn-md w-full',
                                    pathname === item.path ? 'btn-primary' : 'btn-outline'
                                )}
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                    <li>
                        <Link
                            href={ROUTES.MY_ACCOUNT.path}
                            className="btn btn-outline btn-md w-full"
                        >
                            Wyjdź z panelu
                            <SquareArrowLeftIcon />
                        </Link>
                    </li>
                </ul>
            </nav>
            {/* --- Hamburger Button --- */}
            <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="btn btn-primary btn-md lg:hidden"
            >
                Nawigacja panelu <MenuIcon />
            </button>
            {/* --- Mobile Nav --- */}
            <Drawer
                isOpen={isMobileMenuOpen}
                onClose={() => setIsMobileMenuOpen(false)}
                side="left"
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
                            <XIcon />
                        </button>
                    </div>
                    <ul className="flex flex-col gap-4">
                        {PANEL_NAV_ITEMS.map((item) => (
                            <li key={item.path}>
                                <Link
                                    href={item.path}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={cn(
                                        'btn btn-md w-full',
                                        pathname === item.path ? 'btn-primary' : 'btn-outline'
                                    )}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link
                                href={ROUTES.MY_ACCOUNT.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="btn btn-outline btn-md w-full"
                            >
                                Wyjdź z panelu
                                <SquareArrowLeftIcon />
                            </Link>
                        </li>
                    </ul>
                </nav>
            </Drawer>
        </header>
    );
}
