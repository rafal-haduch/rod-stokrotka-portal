'use client';

import { PlusIcon } from 'lucide-react';
import { useState } from 'react';

import { CRUDModalType } from '@/types/crud-modal';

import {
    CreatedPlotResponse,
    DeletedPlotResponse,
    UpdatedPlotResponse,
} from '@/features/plot/server/plot-api-responses';
import { PlotDetails } from '@/features/plot/domain/plot-read-models';

import { CreatePlotModal } from '@/features/plot/ui/create-plot/create-plot-modal';
import { DeletePlotModal } from '@/features/plot/ui/delete-plot/delete-plot-modal';
import { UpdatePlotModal } from '@/features/plot/ui/update-plot/update-plot-modal';
import { PlotsTable } from '@/features/plot/ui/plots-panel/plots-table';
import { ReadPlotModal } from '@/features/plot/ui/read-plot/read-plot-modal';

interface PlotsPanelViewProps {
    plotDetailsList: PlotDetails[];
}

export function PlotsPanelView({ plotDetailsList }: PlotsPanelViewProps) {
    //NOTE: Copy plot table rows into state for local update after server action mutation.
    const [plotRows, setPlotRows] = useState<PlotDetails[]>(plotDetailsList);
    const [activeModal, setActiveModal] = useState<CRUDModalType>(null);
    const [selectedPlot, setSelectedPlot] = useState<PlotDetails | null>(null);

    const openModal = (type: CRUDModalType, plot?: PlotDetails) => {
        setSelectedPlot(plot ?? null);
        setActiveModal(type);
    };

    const closeModal = () => {
        setActiveModal(null);
        setSelectedPlot(null);
    };

    const addPlotInTable = (createdPlot: CreatedPlotResponse) => {
        const newPlot: PlotDetails = {
            id: createdPlot.id,
            number: createdPlot.number,
            area: createdPlot.area,
            isLeasable: createdPlot.isLeasable,
            isConnectedToElectricityGrid: createdPlot.isConnectedToElectricityGrid,
            isOwnedByAssociation: createdPlot.isOwnedByAssociation,
            note: createdPlot.note,
        };

        setPlotRows((prev) => [newPlot, ...prev]);
    };

    const updatePlotInTable = (updatedPlot: UpdatedPlotResponse) => {
        const editedPlot: PlotDetails = {
            id: updatedPlot.id,
            number: updatedPlot.number,
            area: updatedPlot.area,
            isLeasable: updatedPlot.isLeasable,
            isConnectedToElectricityGrid: updatedPlot.isConnectedToElectricityGrid,
            isOwnedByAssociation: updatedPlot.isOwnedByAssociation,
            note: updatedPlot.note,
        };

        setPlotRows((prev) => prev.map((p) => (p.id === updatedPlot.id ? editedPlot : p)));
    };

    const removePlotFromTable = (plotId: number) => {
        setPlotRows((prev) => prev.filter((p) => p.id !== plotId));
    };

    return (
        <>
            <button
                type="button"
                title="Dodaj nową działkę"
                onClick={() => openModal('create')}
                className="btn btn-lg btn-action-primary mx-auto mb-4"
            >
                <PlusIcon aria-hidden="true" />
            </button>

            <PlotsTable
                plotList={plotRows}
                onRead={openModal}
                onEdit={openModal}
                onDelete={openModal}
            />

            {activeModal === 'create' && (
                <CreatePlotModal
                    onClose={() => {
                        closeModal();
                    }}
                    onPlotCreated={(createdPlot: CreatedPlotResponse) => {
                        closeModal();
                        addPlotInTable(createdPlot);
                    }}
                />
            )}

            {activeModal === 'read' && selectedPlot && (
                <ReadPlotModal
                    plot={selectedPlot}
                    onClose={() => closeModal()}
                    onRequestEdit={openModal}
                />
            )}

            {activeModal === 'update' && selectedPlot && (
                <UpdatePlotModal
                    plot={selectedPlot}
                    onClose={() => {
                        closeModal();
                    }}
                    onPlotUpdated={(updatedPlot: UpdatedPlotResponse) => {
                        closeModal();
                        updatePlotInTable(updatedPlot);
                    }}
                />
            )}

            {activeModal === 'delete' && selectedPlot && (
                <DeletePlotModal
                    plot={selectedPlot}
                    onClose={() => {
                        closeModal();
                    }}
                    onPlotDeleted={(deletedPlot: DeletedPlotResponse) => {
                        closeModal();
                        removePlotFromTable(deletedPlot.id);
                    }}
                />
            )}
        </>
    );
}
