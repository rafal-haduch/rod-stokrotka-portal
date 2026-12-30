'use client';

import { useState } from 'react';

import { formatPrice } from '@/utils/format-price-pln';
import { safeAction, SafeActionResult } from '@/lib/safe-action';
import Modal from '@/components/ui/modal';

import { AnnualFeeDetails } from '@/features/annual-fees/domain/annual-fees-read-models';
import { deleteAnnualFee } from '@/features/annual-fees/server/actions/delete-annual-fee-action';
import { DeletedAnnualFeeResponse } from '@/features/annual-fees/server/annual-fees-api-response';
import DeleteAnnualFeeForm from '@/features/annual-fees/ui/delete-annual-fee/delete-annual-fee-form';

interface DeleteAnnualFeeModal {
    annualFee: AnnualFeeDetails;
    onClose: () => void;
    onAnnualFeeDeleted: (deletedAnnualFee: DeletedAnnualFeeResponse) => void;
}

export default function DeleteAnnualFeeModal({
    annualFee,
    onClose,
    onAnnualFeeDeleted,
}: DeleteAnnualFeeModal) {
    const [result, setResult] = useState<SafeActionResult<DeletedAnnualFeeResponse> | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setResult(null);
        setLoading(true);

        const formData = new FormData(e.currentTarget);

        const res = await safeAction(() => deleteAnnualFee(formData));

        setResult(res);

        if (res.success) {
            onAnnualFeeDeleted(res.data);
        }

        setLoading(false);
    }

    const errorMsg = !result?.success && result?.errorMsg ? result.errorMsg : null;
    return (
        <Modal isOpen onClose={() => onClose()} ariaLabelledBy="delete-annual-fee-form-title">
            <h2
                id="delete-annual-fee-form-title"
                className="mb-5 px-6 text-center text-lg font-semibold sm:text-xl"
            >
                Usuń opłatę roczną
            </h2>
            <p>
                Czy na pewno chcesz usunąć opłatę z {annualFee.year} roku za działkę o numerze{' '}
                {annualFee.plot.number} na kwotę{' '}
                {formatPrice(
                    annualFee.plotAreaFee +
                        annualFee.membershipFee +
                        annualFee.wasteFee +
                        (annualFee.electricityFee ?? 0)
                )}
                ?{' '}
                <strong className="text-state-warning">
                    Uwaga - tę operację może cofnąć jedynie administrator strony!
                </strong>
            </p>
            <DeleteAnnualFeeForm
                annualFee={annualFee}
                onSubmit={handleSubmit}
                onCloseModal={onClose}
                loading={loading}
                errorMsg={errorMsg}
            />
        </Modal>
    );
}
