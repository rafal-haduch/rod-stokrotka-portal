import { ReactNode } from 'react';

export default function LegalLayout({ children }: { children: ReactNode }) {
    return <main className="mx-auto min-h-screen max-w-7xl">{children}</main>;
}
