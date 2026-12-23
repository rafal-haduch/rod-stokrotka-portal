'use client';

import { Save } from 'lucide-react';
import { UserRole } from '@prisma/client';

import { formatDate } from '@/utils/format-date';

import { ComponentWithPlotOptionsProps } from '@/features/plot/domain/plot-types';
import { MultiSelectPlotsDropdown } from '@/features/plot/ui/multi-select-plots-dropdown';

import { getUserRoleLabel } from '@/features/user/ui/user-role-labels';
import { UserDetails } from '@/features/user/domain/user-read-models';

interface UpdateUserFormProps extends ComponentWithPlotOptionsProps {
    userData: UserDetails;
    assignableRoles: UserRole[];
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    loading: boolean;
    errorMsg: string | null;
}

export function UpdateUserForm({
    userData,
    assignableRoles,
    plotOptions,
    onSubmit,
    loading,
    errorMsg,
}: UpdateUserFormProps) {
    const plotOptionsForSelect = plotOptions.map((plot) => ({
        id: plot.id,
        label: `${plot.number}`,
    }));

    return (
        <form
            onSubmit={onSubmit}
            aria-labelledby="update-user-form-heading"
            aria-busy={loading}
            className="w-full"
        >
            <h2
                id="update-user-form-heading"
                className="mb-5 px-6 text-center text-lg font-semibold sm:text-xl"
            >
                Edytuj konto działkowca
            </h2>

            <fieldset className="w-full">
                <legend className="sr-only">Edytuj dane konta działkowca</legend>
                <div className="grid w-full grid-cols-1 items-start gap-x-4 gap-y-2 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-y-3">
                    <h3 className="border-surface-border text-foreground-muted col-span-full border-b pt-1 pb-2 text-sm font-semibold sm:text-center">
                        Dane działkowca
                    </h3>
                    <input id="userId" type="hidden" name="userId" value={userData.id} />
                    {/* --- First Name --- */}
                    <label
                        htmlFor="firstName"
                        className="text-sm font-medium sm:justify-self-end sm:pt-2"
                    >
                        <span aria-hidden="true">*</span> Imię{' '}
                        <span className="sr-only">(wymagane)</span>
                    </label>
                    <input
                        id="firstName"
                        type="text"
                        name="firstName"
                        autoComplete="given-name"
                        required
                        defaultValue={userData.firstName}
                        className="input-form w-full min-w-0"
                    />
                    {/* --- Last Name --- */}
                    <label
                        htmlFor="lastName"
                        className="text-sm font-medium sm:justify-self-end sm:pt-2"
                    >
                        <span aria-hidden="true">*</span> Nazwisko{' '}
                        <span className="sr-only">(wymagane)</span>
                    </label>
                    <input
                        id="lastName"
                        type="text"
                        name="lastName"
                        autoComplete="family-name"
                        required
                        defaultValue={userData.lastName}
                        className="input-form w-full min-w-0"
                    />
                    {/* --- Role --- */}
                    <label
                        htmlFor="role"
                        className="text-sm font-medium sm:justify-self-end sm:pt-2"
                    >
                        <span aria-hidden="true">*</span> Rola{' '}
                        <span className="sr-only">(wymagane)</span>
                    </label>
                    <select
                        id="role"
                        name="role"
                        defaultValue={userData.role}
                        className="input-form w-full min-w-0"
                    >
                        {assignableRoles.map((role) => (
                            <option key={role} value={role}>
                                {getUserRoleLabel(role)}
                            </option>
                        ))}
                    </select>
                    {/* --- ROD Member Since --- */}
                    <label
                        htmlFor="memberSince"
                        className="text-sm font-medium sm:justify-self-end sm:pt-2"
                    >
                        Członek ROD od
                    </label>
                    <input
                        id="memberSince"
                        type="text"
                        name="memberSince"
                        placeholder="dd.mm.rrrr"
                        inputMode="numeric"
                        autoComplete="off"
                        defaultValue={
                            userData.memberSince != null ? formatDate(userData.memberSince) : ''
                        }
                        className="input-form w-full min-w-0"
                    />
                    {/* --- Plots --- */}
                    <h3 className="border-surface-border text-foreground-muted col-span-full mt-2 border-b pt-1 pb-2 text-sm font-semibold sm:text-center">
                        Działki
                    </h3>
                    {/* --- Lease Plots --- */}
                    <label
                        htmlFor="leasePlotIds"
                        className="text-sm font-medium sm:justify-self-end sm:pt-2"
                    >
                        Dzierżawi
                    </label>
                    <MultiSelectPlotsDropdown
                        id="leasePlotIds"
                        name="leasePlotIds"
                        initialSelectedIds={userData.leasePlots.map((plot) => plot.id)}
                        options={plotOptionsForSelect}
                        className="input-form"
                    />
                    {/* --- Jointly Used Plots  --- */}
                    <label
                        htmlFor="jointlyUsedPlotIds"
                        className="text-sm font-medium sm:justify-self-end sm:pt-2"
                    >
                        Współużytkuje
                    </label>
                    <MultiSelectPlotsDropdown
                        id="jointlyUsedPlotIds"
                        name="jointlyUsedPlotIds"
                        initialSelectedIds={userData.jointlyUsedPlots.map((plot) => plot.id)}
                        options={plotOptionsForSelect}
                        className="input-form"
                    />
                </div>
            </fieldset>

            <p className="text-foreground-muted mt-4 text-center text-xs sm:text-sm">
                <span aria-hidden="true">*</span> Pola wymagane
            </p>

            <div className="min-h-10 py-2 text-center" aria-live="polite" aria-atomic="true">
                {errorMsg && (
                    <p className="text-state-error text-sm" role="alert">
                        {errorMsg}
                    </p>
                )}
            </div>

            <div className="flex justify-center">
                <button
                    type="submit"
                    disabled={loading}
                    title="Zapisz wprowadzone dane konta"
                    className="btn btn-lg btn-primary min-h-11 w-full sm:w-auto"
                >
                    {loading ? 'Zapisywanie…' : 'Zapisz'}
                    {!loading && <Save aria-hidden="true" />}
                </button>
            </div>
        </form>
    );
}
