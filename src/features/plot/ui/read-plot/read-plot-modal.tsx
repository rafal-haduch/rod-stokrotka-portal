import { CRUDModalType } from '@/types/crud-modal';
import Modal from '@/components/ui/modal';

import { PlotDetails } from '@/features/plot/domain/plot-read-models';
import { PlotDetailsView } from '@/features/plot/ui/read-plot/read-plot-view';

interface ReadPlotModalProps {
    plot: PlotDetails;
    onClose: () => void;
    onRequestEdit: (type: CRUDModalType, plot: PlotDetails) => void;
}

export function ReadPlotModal({ plot, onClose, onRequestEdit }: ReadPlotModalProps) {
    return (
        <Modal
            isOpen
            onClose={onClose}
            size="medium"
            ariaLabelledBy="read-plot-details-title"
            wrapperClassName="h-dvh items-center overflow-y-auto"
        >
            <PlotDetailsView plot={plot} onRequestEdit={() => onRequestEdit('update', plot)} />
        </Modal>
    );
}
