'use client';

import { Pencil, Search, Trash2 } from 'lucide-react';

import { CRUDModalType } from '@/types/crud-modal';

import { UserDetails } from '@/features/user/domain/user-read-models';
import { getUserRoleLabel } from '@/features/user/ui/user-role-labels';
import { AssignedPlotsListToUser } from '@/features/user/ui/assigned-plots-list-to-user';

interface UsersTableProps {
    userList: UserDetails[];
    onRead: (type: CRUDModalType, user: UserDetails) => void;
    onUpdate: (type: CRUDModalType, user: UserDetails) => void;
    onDelete: (type: CRUDModalType, user: UserDetails) => void;
}

export function UsersTable({ userList, onRead, onUpdate, onDelete }: UsersTableProps) {
    function handleRowClick(user: UserDetails) {
        //NOTE: Tailwind's `md:` breakpoint - because the 'details' button in the table becomes visible starting from this point.
        if (window.matchMedia('(min-width: 48rem)').matches) return;

        onRead('read', user);
    }

    return (
        <div className="overflow-x-auto">
            <table
                atia-label="Tabela konta działkowców"
                className="table-border table-alternating-rows table-hover-row-brand w-full text-sm md:text-base"
            >
                <thead className="bg-table-background-head">
                    <tr>
                        <th>lp.</th>
                        <th className="sm:hidden">Działkowiec</th>
                        <th className="hidden sm:table-cell">Imię</th>
                        <th className="hidden sm:table-cell">Nazwisko</th>
                        <th className="hidden xl:table-cell">Rola</th>
                        <th className="hidden md:table-cell">Działki</th>
                        <th>Logowanie</th>
                        <th className="hidden md:table-cell">Szczegóły</th>
                        <th className="hidden md:table-cell">Edytuj</th>
                        <th>Usuń</th>
                    </tr>
                </thead>
                <tbody>
                    {userList.map((userItem, i) => (
                        <tr key={userItem.id} onClick={() => handleRowClick(userItem)}>
                            <td>{i + 1}</td>
                            <td className="sm:hidden">{`${userItem.firstName}  ${userItem.lastName[0]}.`}</td>
                            <td className="hidden sm:table-cell">{userItem.firstName}</td>
                            <td className="hidden sm:table-cell">{userItem.lastName}</td>
                            <td className="hidden xl:table-cell">
                                {getUserRoleLabel(userItem.role)}
                            </td>
                            <td className="hidden md:table-cell">
                                <AssignedPlotsListToUser
                                    plots={[...userItem.leasePlots, ...userItem.jointlyUsedPlots]}
                                    centerItems={true}
                                />
                            </td>
                            <td>
                                {userItem.lastVisit
                                    ? new Date(userItem.lastVisit).toLocaleDateString('pl-PL')
                                    : '—'}
                            </td>
                            <td className="hidden md:table-cell">
                                <button
                                    type="button"
                                    title="Zobacz szczegóły konta"
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        onRead('read', userItem);
                                    }}
                                    className="btn btn-in-table btn-md btn-action-primary"
                                >
                                    <Search aria-hidden="true" />
                                </button>
                            </td>
                            <td className="hidden md:table-cell">
                                <button
                                    type="button"
                                    title="Edytuj dane konta"
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        onUpdate('update', userItem);
                                    }}
                                    className="btn btn-in-table btn-md btn-action-primary"
                                >
                                    <Pencil aria-hidden="true" />
                                </button>
                            </td>
                            <td>
                                <button
                                    type="button"
                                    title="Usuń konto"
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        onDelete('delete', userItem);
                                    }}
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
