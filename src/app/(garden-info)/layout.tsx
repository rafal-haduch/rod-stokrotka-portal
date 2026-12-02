import type { ReactNode } from 'react';

import { ImageSeparator } from '@/components/layout/image-separator';

export default function GardenInfoLayout({ children }: { children: ReactNode }) {
    return (
        <main className="mx-auto min-h-screen max-w-7xl">
            {children}
            <ImageSeparator />
        </main>
    );
}
