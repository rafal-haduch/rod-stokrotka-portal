'use client';

import { Palette } from 'lucide-react';
import { cn } from '@/shared/utils/cn';
import { useState } from 'react';
import ThemesSelectorModal from '@/features/theme/ui/themes-selector-modal';

export default function OpenThemesSelectorModalButton() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setIsModalOpen(!isModalOpen)}
                aria-label="Wybierz motyw sezonowy"
                title="Wybierz motyw sezonowy"
                className={cn(
                    'btn btn-sm btn-primary fixed right-4 bottom-6 flex h-12 w-12 items-center justify-center rounded-full shadow-lg'
                )}
            >
                <Palette className="h-6 w-6" aria-hidden="true" />
            </button>
            <ThemesSelectorModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
}
