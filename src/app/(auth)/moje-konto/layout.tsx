import AccountNav from '@/app/(auth)/moje-konto/_components/account-nav';

export default async function MyAccountLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <AccountNav />
            <main className="mx-auto min-h-screen max-w-7xl">{children}</main>
        </>
    );
}
