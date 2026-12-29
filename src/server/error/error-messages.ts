import { ErrorCode } from './error-codes';

/**
 * Maps application error codes to user-friendly messages
 * that can be displayed in the UI.
 *
 * @see ErrorCode
 */
export const ERROR_MESSAGES: Record<ErrorCode, string> = {
    // --- Domain ---
    // Auth
    [ErrorCode.NO_SESSION]: 'Brak aktywnej sesji!',
    [ErrorCode.NO_PERMISSION]: 'Brak odpowiednich uprawnień!',
    [ErrorCode.WRONG_CREDENTIALS]: 'Nieprawidłowy login lub hasło!',
    // Validation
    [ErrorCode.INVALID_INPUT]: 'Nieprawidłowe dane!',
    [ErrorCode.EMPTY_INPUT]: 'Uzupełnij wymagane pola!',
    // User
    [ErrorCode.USER_NOT_FOUND]: 'Użytkownik nie istnieje!',
    [ErrorCode.WRONG_PASSWORD]: 'Nieprawidłowe hasło!',
    [ErrorCode.WEAK_PASSWORD]: 'Hasło jest zbyt słabe!',
    [ErrorCode.NEW_PASSWORDS_MISMATCH]: 'Nowe hasła nie są takie same!',
    [ErrorCode.SAME_NEW_PASSWORD]: 'Nowe hasło musi być inne niż obecne!',
    //Annual Fee
    [ErrorCode.ANNUAL_FEE_ALREADY_EXISTS]: 'Istnieje już opłata za ten rok dla tej działki.',
    [ErrorCode.ANNUAL_FEE_LIST_ALREADY_EXISTS]:
        'Lista opłat dla tego roku już istnieje dla co najmniej jednej działki.',
    [ErrorCode.ANNUAL_FEE_PLOT_AREA_MISSING]:
        'Każda aktywna działka musi mieć uzupełnioną powierzchnię.',
    [ErrorCode.ANNUAL_FEE_NO_PLOTS]:
        'Brak aktywnych działek, dla których można wygenerować opłaty.',
    [ErrorCode.NO_USERS_ASSIGNED_TO_PLOT_FOR_FEE_IS_CREATE]:
        'Brak użytkowników przypisanych do działki, dla której próbowano utworzyć opłatę',

    // --- System ----
    [ErrorCode.DATABASE_ERROR]: 'Wystąpił błąd bazy danych! Spróbuj ponownie.',
    [ErrorCode.SERVER_ERROR]: 'Wystąpił błąd serwera! Spróbuj ponownie.',

    // --- Unexpected ---
    [ErrorCode.UNEXPECTED]: 'Wystąpił nieoczekiwany błąd, spróbuj ponownie.',
};
