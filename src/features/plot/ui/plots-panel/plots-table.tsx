'use client';

import { PencilIcon, SearchIcon, Trash2Icon } from 'lucide-react';

import { getBooleanLabel } from '@/utils/format-boolean-label';
import { CRUDModalType } from '@/types/crud-modal';

import { PlotDetails } from '@/features/plot/domain/plot-read-models';

interface PlotsTableProps {
    plotList: PlotDetails[];
    onRead: (type: CRUDModalType, plot: PlotDetails) => void;
    onEdit: (type: CRUDModalType, plot: PlotDetails) => void;
    onDelete: (type: CRUDModalType, plot: PlotDetails) => void;
}

export function PlotsTable({ plotList, onEdit, onRead, onDelete }: PlotsTableProps) {
    function handleRowClick(plot: PlotDetails) {
        //NOTE: Tailwind's `md:` breakpoint - because the 'details' button in the table becomes visible starting from this point.
        if (window.matchMedia('(min-width: 48rem)').matches) return;

        onRead('read', plot);
    }

    return (
        <table
            atia-label="Tabela działek w ogrodzie"
            className="table-border table-alternating-rows table-hover-row-brand w-full text-sm md:text-base"
        >
            <thead className="bg-table-background-head">
                <tr>
                    <th>Numer</th>
                    <th>Powierzchnia (m²)</th>
                    <th>Pod dzierżawę </th>
                    <th className="hidden sm:table-cell">Prąd </th>
                    <th className="hidden sm:table-cell">Własność stowarzyszenia</th>
                    <th className="hidden md:table-cell">Szczegóły</th>
                    <th className="hidden md:table-cell">Edytuj</th>
                    <th>Usuń</th>
                </tr>
            </thead>
            <tbody>
                {plotList.map((plotItem) => (
                    <tr key={plotItem.id} onClick={() => handleRowClick(plotItem)}>
                        <td>{plotItem.number}</td>
                        <td>
                            {plotItem.area !== null && plotItem.area !== undefined
                                ? plotItem.area.toString()
                                : '—'}
                        </td>
                        <td>{getBooleanLabel(plotItem.isLeasable)}</td>
                        <td className="hidden sm:table-cell">
                            {getBooleanLabel(plotItem.isConnectedToElectricityGrid)}
                        </td>
                        <td className="hidden sm:table-cell">
                            {getBooleanLabel(plotItem.isOwnedByAssociation)}
                        </td>
                        <td className="hidden px-4 align-middle md:table-cell">
                            <button
                                type="button"
                                title="Zobacz szczegóły działki"
                                onClick={(event) => {
                                    event.stopPropagation();
                                    onRead('read', plotItem);
                                }}
                                className="btn btn-md btn-in-table btn-action-primary"
                            >
                                <SearchIcon aria-hidden="true" />
                            </button>
                        </td>
                        <td className="hidden px-4 align-middle md:table-cell">
                            <button
                                type="button"
                                title="Edytuj dane działki"
                                onClick={(event) => {
                                    event.stopPropagation();
                                    onEdit('update', plotItem);
                                }}
                                className="btn btn-md btn-in-table btn-action-primary"
                            >
                                <PencilIcon aria-hidden="true" />
                            </button>
                        </td>
                        <td className="px-4 align-middle">
                            <button
                                type="button"
                                title="Usuń działkę"
                                onClick={(event) => {
                                    event.stopPropagation();
                                    onDelete('delete', plotItem);
                                }}
                                className="btn btn-md btn-in-table btn-danger-action"
                            >
                                <Trash2Icon aria-hidden="true" />
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
