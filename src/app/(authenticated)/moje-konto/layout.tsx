import { Metadata } from 'next';

import UserPanelHeader from './_components/user-panel-header';

export const metadata: Metadata = {
    title: 'Mój profil',
    robots: 'noindex, nofollow',
};

export default async function MyAccountLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <UserPanelHeader />
            <main className="mx-auto min-h-screen max-w-7xl">{children}</main>
        </>
    );
}
