import Modal from '@/components/ui/modal';
import { AnnualFeeDetails } from '@/features/annual-fees/domain/annual-fees-read-models';
import { UpdatedAnnualFeeResponse } from '@/features/annual-fees/server/annual-fees-api-response';
import UpdateAnnualFeeForm from '@/features/annual-fees/ui/update-annual-fee/update-annufal-fee-form';
import { PlotMinimalReference } from '@/features/plot/domain/plot-types';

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
    return (
        <Modal isOpen onClose={() => onClose()} ariaLabelledBy="">
            <UpdateAnnualFeeForm />
        </Modal>
    );
}
