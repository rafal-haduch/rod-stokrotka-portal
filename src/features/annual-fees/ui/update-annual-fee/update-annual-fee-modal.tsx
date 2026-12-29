import { useState } from 'react';

import { safeAction, SafeActionResult } from '@/lib/safe-action';
import Modal from '@/components/ui/modal';

import { PlotMinimalReference } from '@/features/plot/domain/plot-types';

import { AnnualFeeDetails } from '@/features/annual-fees/domain/annual-fees-read-models';
import { updateAnnualFee } from '@/features/annual-fees/server/actions/update-annual-fee-action';
import { UpdatedAnnualFeeResponse } from '@/features/annual-fees/server/annual-fees-api-response';
import UpdateAnnualFeeForm from '@/features/annual-fees/ui/update-annual-fee/update-annufal-fee-form';

interface UpdateAnnualFeeModalProps {
    annualFee: AnnualFeeDetails;
    plotsWhichFeeCanBeAssigned: PlotMinimalReference[];
    onClose: () => void;
    onAnnualFeeUpdated: (updatedAnnualFeeRow: UpdatedAnnualFeeResponse) => void;
}

export default function UpdateAnnualFeeModal({
    annualFee,
    plotsWhichFeeCanBeAssigned,
    onClose,
    onAnnualFeeUpdated,
}: UpdateAnnualFeeModalProps) {
    const [result, setResult] = useState<SafeActionResult<UpdatedAnnualFeeResponse> | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setResult(null);
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const res = await safeAction(() => updateAnnualFee(formData));
        setResult(res);

        if (res.success) {
            onAnnualFeeUpdated(res.data);
        }

        setLoading(false);
    }

    const errorMsg = !result?.success && result?.errorMsg ? result.errorMsg : null;

    return (
        <Modal isOpen onClose={() => onClose()} ariaLabelledBy="">
            <UpdateAnnualFeeForm
                annualFee={annualFee}
                plotsWhichFeeCanBeAssigned={plotsWhichFeeCanBeAssigned}
                onSubmit={handleSubmit}
                loading={loading}
                errorMsg={errorMsg}
            />
        </Modal>
    );
}
