'use client';

import { useState } from 'react';

import { safeAction, SafeActionResult } from '@/lib/safe-action';
import Modal from '@/components/ui/modal';

import { updatePlot } from '@/features/plot/server/actions/update-plot-action';
import { UpdatedPlotResponse } from '@/features/plot/server/plot-api-responses';
import { PlotDetails } from '@/features/plot/domain/plot-read-models';
import { UpdatePlotForm } from '@/features/plot/ui/update-plot/update-plot-form';

interface UpdatePlotModalProps {
    plot: PlotDetails;
    onClose: () => void;
    onPlotUpdated: (updatedPlotRow: UpdatedPlotResponse) => void;
}

export function UpdatePlotModal({ plot, onClose, onPlotUpdated }: UpdatePlotModalProps) {
    const [result, setResult] = useState<SafeActionResult<UpdatedPlotResponse> | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setResult(null);
        setLoading(true);

        const formData = new FormData(e.currentTarget);

        const res = await safeAction(() => updatePlot(formData));

        setResult(res);

        if (res.success) {
            onPlotUpdated(res.data);
        }

        setLoading(false);
    }

    const errorMsg = !result?.success && result?.errorMsg ? result.errorMsg : null;

    return (
        <Modal
            isOpen
            onClose={() => {
                setResult(null);
                onClose();
            }}
            size="medium"
            ariaLabelledBy="edit-plot-form-heading"
            wrapperClassName="h-dvh items-start md:items-center overflow-y-auto"
        >
            <UpdatePlotForm
                plotData={plot}
                onSubmit={handleSubmit}
                loading={loading}
                errorMsg={errorMsg}
            />
        </Modal>
    );
}
