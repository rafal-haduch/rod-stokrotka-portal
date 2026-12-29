'use client';

import { useState } from 'react';

import { safeAction, SafeActionResult } from '@/lib/safe-action';
import Modal from '@/components/ui/modal';

import {
    generateCompleteAnnualFeesListAction,
    GenerateAnnualFeesListResponse,
} from '@/features/annual-fees/server/actions/generate-complete-annual-fees-list-action';
import { completeMissingAnnualFees } from '@/features/annual-fees/server/actions/complete-missing-annual-fees-action';
import GenerateAnnualFeesForm from '@/features/annual-fees/ui/create-annual-fee/generate-annual-fees-form';

interface GenerateAnnualFeesModalProps {
    onClose: () => void;
    onGenerated: (result: GenerateAnnualFeesListResponse) => void;
    mode?: 'generate' | 'complete';
}

export default function GenerateAnnualFeesModal({
    onClose,
    onGenerated,
    mode = 'generate',
}: GenerateAnnualFeesModalProps) {
    const [result, setResult] = useState<SafeActionResult<GenerateAnnualFeesListResponse> | null>(
        null
    );
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setLoading(true);
        setResult(null);
        const formData = new FormData(event.currentTarget);
        const actionResult = await safeAction(() =>
            mode === 'complete'
                ? completeMissingAnnualFees(formData)
                : generateCompleteAnnualFeesListAction(formData)
        );
        setResult(actionResult);
        if (actionResult.success) onGenerated(actionResult.data);
        setLoading(false);
    }

    const errorMsg = result && !result.success ? result.errorMsg : null;

    return (
        <Modal isOpen onClose={onClose} ariaLabelledBy="generate-annual-fees-title" size="medium">
            <GenerateAnnualFeesForm
                onSubmit={handleSubmit}
                loading={loading}
                errorMsg={errorMsg}
                mode={mode}
            />
        </Modal>
    );
}
