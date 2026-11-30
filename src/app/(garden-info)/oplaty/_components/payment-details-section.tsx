'use client';

import { useEffect, useRef, useState } from 'react';
import { Copy } from 'lucide-react';

import { bankAccountNumber } from '@/data/association';

import PageSection, { PAGE_SECTION_PRESETS } from '@/components/layout/page-section';
import AnimateOnView from '@/components/layout/animated-h2';

export default function PaymentDetailsSection() {
    const [isVisibleCopyMessage, setIsVisibleCopyMessage] = useState(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, []);

    async function copyAccountNumber() {
        try {
            await navigator.clipboard.writeText(bankAccountNumber);

            setIsVisibleCopyMessage(true);

            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            timeoutRef.current = setTimeout(() => {
                setIsVisibleCopyMessage(false);
                timeoutRef.current = null;
            }, 4500);
        } catch {
            alert(
                'Błąd kopiowania numeru rachunku bankowego! Prosimy skopiować lub przepisać go ręcznie.'
            );
        }
    }

    return (
        <PageSection {...PAGE_SECTION_PRESETS.between} aria-labelledby="payment-details-title">
            <AnimateOnView className="h2-animate">
                <h2 id="payment-details-title">Dane do przelewu</h2>
            </AnimateOnView>
            <div className="flex flex-col gap-6 text-left sm:text-center">
                <div className="flex flex-col gap-2">
                    <p>
                        Numer konta bankowego Stowarzyszenia Ogrodowego „Stokrotka” Sanok (Santander
                        Bank Polska):
                    </p>
                    <strong className="text-lg sm:text-2xl">{bankAccountNumber}</strong>
                </div>

                <div className="flex flex-col items-center gap-2">
                    <button
                        type="button"
                        onClick={copyAccountNumber}
                        className="btn btn-lg btn-outline"
                    >
                        Skopiuj numer <Copy aria-hidden="true" />
                    </button>

                    <p role="status" aria-live="polite" className="text-state-error min-h-12">
                        {isVisibleCopyMessage
                            ? 'Numer rachunku bankowego został skopiowany. Przed wysłaniem przelewu upewnij się, że jest poprawny!'
                            : ''}
                    </p>
                </div>

                <div className="flex flex-col gap-2">
                    <h3>Tytuł przelewu</h3>
                    <p>W tytule przelewu podaj numer działki, czego dotyczy przelew i rok.</p>
                    <div className="flex flex-col gap-4 pt-8">
                        <div>
                            <p>Wzór tytułu przelewu: </p>
                            <p className="font-bold italic">
                                "Numer działki, czego dotyczy przelew - rok"
                            </p>
                        </div>
                        <div>
                            <p>Przykładowy tytuł przelewu:</p>
                            <p className="font-bold italic">
                                "Działka nr 123, opłata za użytkowanie działki - 2025"
                                <br />
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </PageSection>
    );
}
