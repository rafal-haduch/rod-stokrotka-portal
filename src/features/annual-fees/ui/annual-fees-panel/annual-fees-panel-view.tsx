'use client';

import { useState } from 'react';

import { AnnualFeeDetails } from '@/features/annual-fees/domain/annual-fees-read-models';
import { CRUDModalType } from '@/types/crud-modal';
import { PlusIcon, SparklesIcon } from 'lucide-react';
import { AnnualFeesTable } from '@/features/annual-fees/ui/annual-fees-panel/annual-fees-table';
import GenerateAnnualFeesListModal from '@/features/annual-fees/ui/create-annual-fee/generate-annual-fees-list-modal';
import { useRouter } from 'next/navigation';
import CreateAnnualFeeModal from '@/features/annual-fees/ui/create-annual-fee/create-annual-fee-modal';
import {
    CreatedAnnualFeeResponse,
    DeletedAnnualFeeResponse,
    UpdatedAnnualFeeResponse,
} from '@/features/annual-fees/server/annual-fees-api-response';
import ReadAnnualFeeModal from '@/features/annual-fees/ui/read-annual-fee/read-annual-fee-modal';
import UpdateAnnualFeeModal from '@/features/annual-fees/ui/update-annual-fee/update-annual-fee-modal';
import DeleteAnnualFeeModal from '@/features/annual-fees/ui/delete-annual-fee/delete-annual-fee-modal';
import { PlotMinimalReference } from '@/features/plot/domain/plot-types';

interface AnnualFeesPanelViewProps {
    annualFeeDetailsList: AnnualFeeDetails[];
    plotsWhichFeeCanBeAssigned: PlotMinimalReference[];
}

export default function AnnualFeesPanelView({
    annualFeeDetailsList,
    plotsWhichFeeCanBeAssigned,
}: AnnualFeesPanelViewProps) {
    const router = useRouter();
    //NOTE: Copy annual fee table rows into state for local update after server action mutation.
    const [annualFeeRows, setAnnualFeeRows] = useState<AnnualFeeDetails[]>(annualFeeDetailsList);
    const [activeModal, setActiveModal] = useState<CRUDModalType>(null);
    const [selectedAnnualFee, setSelectedAnnualFee] = useState<AnnualFeeDetails | null>(null);
    const [isGenerateModalActive, setIsGenerateModalActive] = useState(false);
    const [selectedYear, setSelectedYear] = useState<number | null>(new Date().getFullYear());

    const availableYears = [...new Set(annualFeeDetailsList.map((fee) => fee.year))].sort(
        (a, b) => b - a
    );
    const displayedYear =
        selectedYear !== null && availableYears.includes(selectedYear)
            ? selectedYear
            : (availableYears[0] ?? null);
    const filteredAnnualFees =
        displayedYear === null
            ? []
            : annualFeeDetailsList.filter((fee) => fee.year === displayedYear);

    const openModal = (type: CRUDModalType, annualFee?: AnnualFeeDetails) => {
        setSelectedAnnualFee(annualFee ?? null);
        setActiveModal(type);
    };

    const closeModal = () => {
        setActiveModal(null);
    };

    const addAnnualFeeInTable = (createdAnnualFee: CreatedAnnualFeeResponse) => {
        const newAnnualFee: AnnualFeeDetails = {
            id: createdAnnualFee.id,
            year: createdAnnualFee.year,
            plot: createdAnnualFee.plot,
            payerNames: createdAnnualFee.payerNames,
            isExemptFromObligationToPay: createdAnnualFee.isExemptFromObligationToPay,
            plotAreaFee: createdAnnualFee.plotAreaFee,
            membershipFee: createdAnnualFee.membershipFee,
            wasteFee: createdAnnualFee.wasteFee,
            electricityFee: createdAnnualFee.electricityFee,
        };

        setAnnualFeeRows((prev) => [newAnnualFee, ...prev]);
    };

    const updateUserInTable = (updatedAnnualFee: UpdatedAnnualFeeResponse) => {
        const editedAnnualFee: AnnualFeeDetails = {
            id: updatedAnnualFee.id,
            year: updatedAnnualFee.year,
            plot: updatedAnnualFee.plot,
            payerNames: updatedAnnualFee.payerNames,
            isExemptFromObligationToPay: updatedAnnualFee.isExemptFromObligationToPay,
            plotAreaFee: updatedAnnualFee.plotAreaFee,
            membershipFee: updatedAnnualFee.membershipFee,
            wasteFee: updatedAnnualFee.wasteFee,
            electricityFee: updatedAnnualFee.electricityFee,
        };

        setAnnualFeeRows((prev) =>
            prev.map((u) => (u.id === editedAnnualFee.id ? editedAnnualFee : u))
        );
    };

    const removeAnnualFeeFromTable = (deletedAnnualFeeId: number) => {
        setAnnualFeeRows((prev) => prev.filter((u) => u.id !== deletedAnnualFeeId));
    };

    return (
        <>
            {!availableYears.includes(new Date().getFullYear()) && (
                <button
                    type="button"
                    title="Wygeneruj nową listę rocznych opłat na bieżący sezon"
                    onClick={() => setIsGenerateModalActive(true)}
                    className="btn btn-lg btn-action-primary mx-auto mb-4"
                >
                    Wygeneruj listę
                    <SparklesIcon aria-hidden="true" />
                </button>
            )}

            <button
                type="button"
                title="Dodaj nową opłatę"
                onClick={() => setActiveModal('create')}
                className="btn btn-lg btn-action-primary mx-auto mb-4"
            >
                <PlusIcon aria-hidden="true" />
            </button>

            <div className="mb-4 flex items-center justify-center gap-2">
                <label htmlFor="annual-fees-year">Opłaty za rok:</label>
                <select
                    id="annual-fees-year"
                    value={displayedYear ?? ''}
                    onChange={(event) => setSelectedYear(Number(event.currentTarget.value))}
                    disabled={availableYears.length === 0}
                    className="input-form w-auto min-w-24"
                >
                    {availableYears.length === 0 ? (
                        <option value="">Brak opłat</option>
                    ) : (
                        availableYears.map((year) => (
                            <option key={year} value={year}>
                                {year}
                            </option>
                        ))
                    )}
                </select>
            </div>

            <AnnualFeesTable
                annualFeesList={filteredAnnualFees}
                onRead={openModal}
                onEdit={openModal}
                onDelete={openModal}
            />

            {isGenerateModalActive && (
                <GenerateAnnualFeesListModal
                    onClose={() => setIsGenerateModalActive(false)}
                    onGenerated={(result) => {
                        setSelectedYear(result.year);
                        setIsGenerateModalActive(false);
                        router.refresh();
                    }}
                />
            )}

            {activeModal === 'create' && selectedYear && (
                <CreateAnnualFeeModal
                    year={selectedYear}
                    plotsWhichFeeCanBeAssigned={plotsWhichFeeCanBeAssigned}
                    onClose={() => {
                        closeModal();
                    }}
                    onAnnualFeeCreated={(createdAnnualFee: CreatedAnnualFeeResponse) => {
                        addAnnualFeeInTable(createdAnnualFee);
                    }}
                />
            )}

            {activeModal === 'read' && selectedAnnualFee && (
                <ReadAnnualFeeModal
                    annualFee={selectedAnnualFee}
                    onClose={() => closeModal()}
                    onRequestEdit={openModal}
                />
            )}

            {activeModal === 'update' && selectedAnnualFee && (
                <UpdateAnnualFeeModal
                    annualFee={selectedAnnualFee}
                    plotsWhichFeeCanBeAssigned={[]}
                    onClose={() => closeModal()}
                    onAnnualFeeUpdated={(updatedAnnualFeeRow: UpdatedAnnualFeeResponse) => {
                        closeModal();
                        updateUserInTable(updatedAnnualFeeRow);
                    }}
                />
            )}

            {activeModal === 'delete' && selectedAnnualFee && (
                <DeleteAnnualFeeModal
                    annualFee={selectedAnnualFee}
                    onClose={closeModal}
                    onAnnualFeeDeleted={(deletedAnnualFee: DeletedAnnualFeeResponse) => {
                        closeModal();
                        removeAnnualFeeFromTable(deletedAnnualFee.id);
                    }}
                />
            )}
        </>
    );
}
