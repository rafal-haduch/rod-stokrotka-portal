'use client';

import { useState } from 'react';

import { safeAction, SafeActionResult } from '@/lib/safe-action';
import Modal from '@/components/ui/modal';

import { deletePlot } from '@/features/plot/server/actions/delete-plot-action';
import { DeletedPlotResponse } from '@/features/plot/server/plot-api-responses';
import { PlotDetails } from '@/features/plot/domain/plot-read-models';
import { DeletePlotForm } from '@/features/plot/ui/delete-plot/delete-plot-form';

interface DeletePlotModalProps {
    plot: PlotDetails;
    onClose: () => void;
    onPlotDeleted: (deletedPlot: DeletedPlotResponse) => void;
}

export function DeletePlotModal({ plot, onClose, onPlotDeleted }: DeletePlotModalProps) {
    const [result, setResult] = useState<SafeActionResult<DeletedPlotResponse> | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setResult(null);
        setLoading(true);

        const formData = new FormData(e.currentTarget);

        const res = await safeAction(() => deletePlot(formData));

        setResult(res);

        if (res.success) {
            onPlotDeleted(res.data);
        }

        setLoading(false);
    }

    const errorMsg = !result?.success && result?.errorMsg ? result.errorMsg : null;

    return (
        <Modal
            isOpen
            onClose={onClose}
            size="small"
            panelHTMLAttributes={{
                'aria-labelledby': 'delete-plot-modal-title',
                'aria-describedby': 'delete-plot-modal-description',
            }}
        >
            <>
                <h2 id="delete-plot-modal-title" className="mb-4 px-6 text-xl">
                    Usuń działkę
                </h2>
                <p id="delete-plot-modal-description" className="mb-4 text-center">
                    Czy na pewno chcesz usunąć działkę nr. <strong>{`${plot.number}`}</strong> o
                    powierzchni <strong>{`${plot.area}`}</strong> m²? <br />{' '}
                    <strong className="text-state-warning">
                        Uwaga - tę operację może cofnąć jedynie administrator strony!
                    </strong>
                </p>
                <DeletePlotForm
                    plot={plot}
                    onSubmit={handleSubmit}
                    onCloseModal={onClose}
                    loading={loading}
                    errorMsg={errorMsg}
                />
            </>
        </Modal>
    );
}
