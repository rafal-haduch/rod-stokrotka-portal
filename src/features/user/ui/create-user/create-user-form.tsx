'use client';

import { UserPlusIcon } from 'lucide-react';
import { UserRole } from '@prisma/client';
import { useState } from 'react';

import { ComponentWithPlotOptionsProps } from '@/features/plot/domain/plot-types';
import { MultiSelectPlotsDropdown } from '@/features/plot/ui/multi-select-plots-dropdown';

import { getUserRoleLabel } from '@/features/user/ui/user-role-labels';

interface CreateUserFormProps extends ComponentWithPlotOptionsProps {
    assignableRoles: UserRole[];
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    loading: boolean;
    errorMsg: string | null;
}

export function CreateUserForm({
    plotOptions,
    assignableRoles,
    onSubmit,
    loading,
    errorMsg,
}: CreateUserFormProps) {
    const [leasePlotIds, setLeasePlotIds] = useState<number[]>([]);
    const [jointlyUsedPlotIds, setJointlyUsedPlotIds] = useState<number[]>([]);

    const conflictingPlotIds = leasePlotIds.filter((id) => jointlyUsedPlotIds.includes(id));
    const conflictingPlotNumbers = conflictingPlotIds
        .map((id) => plotOptions.find((plot) => plot.id === id)?.number)
        .filter((number): number is string => number !== undefined);

    const plotOptionsForSelect = plotOptions.map((plot) => ({
        id: plot.id,
        label: `${plot.number}`,
    }));

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        if (conflictingPlotIds.length > 0) {
            e.preventDefault();
            return;
        }

        onSubmit(e);
    }

    return (
        <form
            onSubmit={handleSubmit}
            aria-labelledby="create-user-form-heading"
            aria-busy={loading}
            className="w-full"
        >
            <h2
                id="create-user-form-heading"
                className="mb-5 px-6 text-center text-lg font-semibold sm:text-xl"
            >
                Stwórz nowe konto działkowca
            </h2>

            <fieldset className="w-full">
                <legend className="sr-only">Dane nowego konta działkowca</legend>
                <div className="grid w-full grid-cols-1 items-start gap-x-4 gap-y-2 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-y-3">
                    <h3 className="border-surface-border text-foreground-muted col-span-full border-b pt-1 pb-2 text-sm font-semibold sm:text-center">
                        Dane działkowca
                    </h3>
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
                        defaultValue={UserRole.ALLOTMENT_GARDENER}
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
                        htmlFor="rodMemberSince"
                        className="text-sm font-medium sm:justify-self-end sm:pt-2"
                    >
                        Członek ROD od
                    </label>
                    <input
                        id="rodMemberSince"
                        type="text"
                        name="rodMemberSince"
                        placeholder="dd.mm.rrrr"
                        inputMode="numeric"
                        autoComplete="off"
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
                        options={plotOptionsForSelect}
                        className="input-form"
                        onSelectionChange={setLeasePlotIds}
                        ariaInvalid={conflictingPlotIds.length > 0}
                        ariaDescribedBy={
                            conflictingPlotIds.length > 0 ? 'plot-assignment-error' : undefined
                        }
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
                        options={plotOptionsForSelect}
                        className="input-form"
                        onSelectionChange={setJointlyUsedPlotIds}
                        ariaInvalid={conflictingPlotIds.length > 0}
                        ariaDescribedBy={
                            conflictingPlotIds.length > 0 ? 'plot-assignment-error' : undefined
                        }
                    />
                    {conflictingPlotIds.length > 0 && (
                        <p
                            id="plot-assignment-error"
                            role="alert"
                            className="text-state-error col-span-full text-center text-sm"
                        >
                            Działka {conflictingPlotNumbers.join(', ')} jest jednocześnie zaznaczona
                            jako dzierżawiona i współużytkowana.
                        </p>
                    )}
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
                    disabled={loading || conflictingPlotIds.length > 0}
                    className="btn btn-lg btn-primary min-h-11 w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                    {loading ? 'Tworzenie…' : 'Utwórz konto'}
                    {<UserPlusIcon aria-hidden="true" />}
                </button>
            </div>
        </form>
    );
}
