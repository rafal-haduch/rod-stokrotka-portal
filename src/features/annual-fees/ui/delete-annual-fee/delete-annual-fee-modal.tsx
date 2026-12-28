import Modal from '@/components/ui/modal';
import { AnnualFeeDetails } from '@/features/annual-fees/domain/annual-fees-read-models';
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
    return (
        <Modal isOpen onClose={() => onClose()} ariaLabelledBy="">
            <DeleteAnnualFeeForm />
        </Modal>
    );
}
