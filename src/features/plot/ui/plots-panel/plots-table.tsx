'use client';

import { PencilIcon, Trash2Icon } from 'lucide-react';

import { CRUDModalType } from '@/types/crud-modal';

import { formatPlotCode } from '@/features/plot/domain/plot-utils';
import { PlotDetails } from '@/features/plot/domain/plot-read-models';

interface PlotsTableProps {
    plotList: PlotDetails[];
    onEdit: (type: CRUDModalType, user: PlotDetails) => void;
    onDelete: (type: CRUDModalType, user: PlotDetails) => void;
}

export function PlotsTable({ plotList, onEdit, onDelete }: PlotsTableProps) {
    return (
        <table
            atia-label="Tabela działek w ogrodzie"
            className="table-border table-alternating-rows table-hover-row-brand w-full text-sm md:text-base"
        >
            <thead className="bg-table-background-head">
                <tr>
                    <th>Numer</th>
                    <th>Kod</th>
                    <th>Powierzchnia (m²)</th>
                    <th>Edytuj</th>
                    <th>Usuń</th>
                </tr>
            </thead>
            <tbody>
                {plotList.map((plotItem) => (
                    <tr key={plotItem.id} className="hover:bg-theme-bg-secondary">
                        <td>{plotItem.number}</td>
                        <td>{formatPlotCode(plotItem.number)}</td>
                        <td>
                            {plotItem.area !== null && plotItem.area !== undefined
                                ? plotItem.area.toString()
                                : '—'}
                        </td>
                        <td className="px-4 align-middle">
                            <button
                                type="button"
                                title="Edytuj dane działki"
                                onClick={() => onEdit('update', plotItem)}
                                className="btn btn-md btn-in-table btn-action-primary"
                            >
                                <PencilIcon aria-hidden="true" />
                            </button>
                        </td>
                        <td className="px-4 align-middle">
                            <button
                                type="button"
                                title="Usuń działkę"
                                onClick={() => onDelete('delete', plotItem)}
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
