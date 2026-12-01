'use client';

import { useState } from 'react';
import { Palette } from 'lucide-react';

import { cn } from '@/shared/utils/cn';

import ThemeSelectorModal from '@/features/theme/ui/theme-selector-modal';

export default function OpenThemeSelectorButton() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setIsModalOpen(!isModalOpen)}
                aria-label="Wybierz motyw sezonowy"
                title="Wybierz motyw sezonowy"
                className={cn(
                    'btn btn-sm btn-primary fixed right-4 bottom-6 flex h-12 w-12 items-center justify-center rounded-full border-2 shadow-lg'
                )}
            >
                <Palette className="h-6 w-6" aria-hidden="true" />
            </button>
            <ThemeSelectorModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
}
