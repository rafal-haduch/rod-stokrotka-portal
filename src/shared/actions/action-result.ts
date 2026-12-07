import { ErrorCode } from '@/server/error/error-codes';

export interface ActionResultSuccess {
    success: true;
}

export interface ActionResultSuccessWithData<T> extends ActionResultSuccess {
    data: T;
}

export interface ActionResultError {
    success: false;
    errorCode: ErrorCode;
    errorMsg: string;
}

export type ActionResult<T> = T extends void
    ? ActionResultSuccess | ActionResultError
    : ActionResultSuccessWithData<T> | ActionResultError;
