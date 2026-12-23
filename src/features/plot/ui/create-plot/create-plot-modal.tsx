'use client';

import { useState } from 'react';

import { safeAction, SafeActionResult } from '@/lib/safe-action';
import Modal from '@/components/ui/modal';

import { createPlot } from '@/features/plot/server/actions/create-plot-action';
import { CreatedPlotResponse } from '@/features/plot/server/plot-api-responses';
import { CreatePlotForm } from '@/features/plot/ui/create-plot/create-plot-form';

interface CreatePlotModalProps {
    onClose: () => void;
    onPlotCreated: (createdPlot: CreatedPlotResponse) => void;
}

export function CreatePlotModal({ onClose, onPlotCreated }: CreatePlotModalProps) {
    const [result, setResult] = useState<SafeActionResult<CreatedPlotResponse> | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setResult(null);
        setLoading(true);

        const formData = new FormData(e.currentTarget);

        const res = await safeAction(() => createPlot(formData));

        setResult(res);

        if (res.success) {
            onPlotCreated(res.data);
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
            ariaLabelledBy="create-plot-form-heading"
            lockScroll
            wrapperClassName="h-dvh items-start md:items-center overflow-y-auto"
        >
            <CreatePlotForm onSubmit={handleSubmit} loading={loading} errorMsg={errorMsg} />
        </Modal>
    );
}
