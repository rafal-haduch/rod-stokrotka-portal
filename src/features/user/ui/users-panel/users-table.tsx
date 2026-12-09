'use client';

import { Pencil, Search, Trash2 } from 'lucide-react';

import { CRUDModalType } from '@/types/crud-modal';

import { UserAccountDetails } from '@/features/user/domain/user-read-models';
import { getUserRoleLabel } from '@/features/user/ui/user-role-labels';

interface Props {
    data: UserAccountDetails[];
    onDetails: (type: CRUDModalType, user: UserAccountDetails) => void;
    onUpdate: (type: CRUDModalType, user: UserAccountDetails) => void;
    onDelete: (type: CRUDModalType, user: UserAccountDetails) => void;
}

export default function UsersTable({ data, onDetails, onUpdate, onDelete }: Props) {
    return (
        <div className="overflow-x-auto">
            <table
                atia-label="Tabela konta działkowców"
                className="table-border table-alternating-rows table-hover-row-brand w-full text-xs md:text-sm lg:text-base"
            >
                <thead className="bg-table-background-head">
                    <tr>
                        <th>lp.</th>
                        <th>Imię</th>
                        <th>Nazwisko</th>
                        <th>Rola</th>
                        <th>Działki</th>
                        <th>Członek od</th>
                        <th>Logowanie</th>
                        <th>Szczegóły</th>
                        <th>Edytuj</th>
                        <th>Usuń</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((userRow, i) => (
                        <tr key={userRow.id}>
                            <td>{i + 1}</td>
                            <td>{userRow.firstName}</td>
                            <td>{userRow.lastName}</td>
                            <td>{getUserRoleLabel(userRow.role)}</td>
                            <td>{userRow.leasePlots.length + userRow.jointlyUsedPlots.length}</td>
                            <td>
                                {userRow.memberSince
                                    ? new Date(userRow.memberSince).toLocaleDateString('pl-PL')
                                    : '—'}
                            </td>
                            <td>
                                {userRow.lastLogin
                                    ? new Date(userRow.lastLogin).toLocaleDateString('pl-PL')
                                    : '—'}
                            </td>
                            <td>
                                <button
                                    type="button"
                                    title="Zobacz szczegóły konta"
                                    onClick={() => onDetails('read', userRow)}
                                    className="btn btn-in-table btn-md btn-action-primary"
                                >
                                    <Search aria-hidden="true" />
                                </button>
                            </td>
                            <td>
                                <button
                                    type="button"
                                    title="Edytuj dane konta"
                                    onClick={() => onUpdate('update', userRow)}
                                    className="btn btn-in-table btn-md btn-action-primary"
                                >
                                    <Pencil aria-hidden="true" />
                                </button>
                            </td>
                            <td>
                                <button
                                    type="button"
                                    title="Usuń konto"
                                    onClick={() => onDelete('delete', userRow)}
                                    className="btn btn-in-table btn-md btn-danger-action"
                                >
                                    <Trash2 aria-hidden="true" />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
