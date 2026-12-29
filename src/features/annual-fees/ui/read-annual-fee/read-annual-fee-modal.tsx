import { CRUDModalType } from '@/types/crud-modal';
import Modal from '@/components/ui/modal';

import { AnnualFeeDetails } from '@/features/annual-fees/domain/annual-fees-read-models';
import ReadAnnualFeeView from '@/features/annual-fees/ui/read-annual-fee/read-annual-fee-view';

interface ReadAnnualFeeModalProps {
    annualFee: AnnualFeeDetails;
    onClose: () => void;
    onRequestEdit: (type: CRUDModalType, annualFee: AnnualFeeDetails) => void;
}

export default function ReadAnnualFeeModal({
    annualFee,
    onClose,
    onRequestEdit,
}: ReadAnnualFeeModalProps) {
    return (
        <Modal
            isOpen
            onClose={() => onClose()}
            size="medium"
            ariaLabelledBy="read-annual-fee-details-title"
            wrapperClassName="h-dvh items-center overflow-y-auto"
        >
            <ReadAnnualFeeView
                annualFee={annualFee}
                onRequestEdit={() => onRequestEdit('update', annualFee)}
            />
        </Modal>
    );
}
