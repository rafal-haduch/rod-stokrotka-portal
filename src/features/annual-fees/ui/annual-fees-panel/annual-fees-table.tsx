'use client';

import { PencilIcon, SearchIcon, Trash2Icon } from 'lucide-react';

import { formatPrice } from '@/utils/format-price-pln';
import { CRUDModalType } from '@/types/crud-modal';

import { AnnualFeeDetails } from '@/features/annual-fees/domain/annual-fees-read-models';

interface AnnualFeesTableProps {
    annualFeesList: AnnualFeeDetails[];
    onRead: (type: CRUDModalType, annualFee: AnnualFeeDetails) => void;
    onUpdate: (type: CRUDModalType, annualFee: AnnualFeeDetails) => void;
    onDelete: (type: CRUDModalType, annualFee: AnnualFeeDetails) => void;
}

export function AnnualFeesTable({
    annualFeesList,
    onUpdate,
    onRead,
    onDelete,
}: AnnualFeesTableProps) {
    function handleRowClick(annualFee: AnnualFeeDetails) {
        //NOTE: Tailwind's `md:` breakpoint - because the 'details' button in the table becomes visible starting from this point.
        if (window.matchMedia('(min-width: 48rem)').matches) return;

        onRead('read', annualFee);
    }

    return (
        <table
            aria-label="Tabela rocznych opłat"
            className="table-border table-alternating-rows table-hover-row-brand w-full text-sm md:text-base"
        >
            <thead className="bg-table-background-head">
                <tr>
                    <th>Działka</th>
                    <th>Płatnicy</th>
                    <th>Prąd</th>
                    <th>Kwota</th>
                    <th className="hidden md:table-cell">Szczegóły</th>
                    <th className="hidden md:table-cell">Edytuj</th>
                    <th>Usuń</th>
                </tr>
            </thead>
            <tbody>
                {annualFeesList.map((annualFeeItem) => (
                    <tr key={annualFeeItem.id} onClick={() => handleRowClick(annualFeeItem)}>
                        <td>{annualFeeItem.plot.number}</td>
                        <td>{annualFeeItem.payerNames}</td>
                        <td>
                            {annualFeeItem.electricityFee
                                ? formatPrice(annualFeeItem.electricityFee)
                                : ''}
                        </td>
                        <td>
                            {formatPrice(
                                annualFeeItem.plotAreaFee +
                                    annualFeeItem.membershipFee +
                                    annualFeeItem.wasteFee +
                                    (annualFeeItem.electricityFee ?? 0)
                            )}
                        </td>
                        <td className="hidden px-4 align-middle md:table-cell">
                            <button
                                type="button"
                                title="Zobacz szczegóły opłaty"
                                onClick={(event) => {
                                    event.stopPropagation();
                                    onRead('read', annualFeeItem);
                                }}
                                className="btn btn-md btn-in-table btn-action-primary"
                            >
                                <SearchIcon aria-hidden="true" />
                            </button>
                        </td>
                        <td className="hidden px-4 align-middle md:table-cell">
                            <button
                                type="button"
                                title="Edytuj dane opłaty"
                                onClick={(event) => {
                                    event.stopPropagation();
                                    onUpdate('update', annualFeeItem);
                                }}
                                className="btn btn-md btn-in-table btn-action-primary"
                            >
                                <PencilIcon aria-hidden="true" />
                            </button>
                        </td>
                        <td className="px-4 align-middle">
                            <button
                                type="button"
                                title="Usuń opłatę"
                                onClick={(event) => {
                                    event.stopPropagation();
                                    onDelete('delete', annualFeeItem);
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
