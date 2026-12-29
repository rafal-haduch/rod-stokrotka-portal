'use clienat';

import { useState } from 'react';

import { safeAction, SafeActionResult } from '@/lib/safe-action';
import Modal from '@/components/ui/modal';

import { PlotMinimalReference } from '@/features/plot/domain/plot-types';

import { createAnnualFee } from '@/features/annual-fees/server/actions/create-annual-fee-action';
import { CreatedAnnualFeeResponse } from '@/features/annual-fees/server/annual-fees-api-response';
import CreateAnnualFeeForm from '@/features/annual-fees/ui/create-annual-fee/create-annual-fee-form';

interface CreateAnnualFeeModalProps {
    year: number;
    plotsWhichFeeCanBeAssigned: PlotMinimalReference[];
    onClose: () => void;
    onAnnualFeeCreated: (createdAnnualFee: CreatedAnnualFeeResponse) => void;
}

export default function CreateAnnualFeeModal({
    year,
    plotsWhichFeeCanBeAssigned,
    onClose,
    onAnnualFeeCreated,
}: CreateAnnualFeeModalProps) {
    const [result, setResult] = useState<SafeActionResult<CreatedAnnualFeeResponse> | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setResult(null);
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const res = await safeAction(() => createAnnualFee(formData));
        setResult(res);

        if (res.success) {
            onAnnualFeeCreated(res.data);
        }

        setLoading(false);
    }

    const errorMsg = !result?.success && result?.errorMsg ? result.errorMsg : null;

    return (
        <Modal isOpen onClose={() => onClose()} ariaLabelledBy="">
            <CreateAnnualFeeForm
                year={year}
                plotsWhichFeeCanBeAssigned={plotsWhichFeeCanBeAssigned}
                onSubmit={handleSubmit}
                loading={loading}
                errorMsg={errorMsg}
            />
        </Modal>
    );
}
