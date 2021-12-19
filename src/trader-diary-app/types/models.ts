declare module 'trader-diary-models' {
    import Enums from 'trader-diary-enums'

    import {Action} from 'redux-actions'

    export interface IAction<T> extends Action<T> {
        payload: T,
    }
    
    export interface IUrl<P> {
        url: string,
        header: object,
        params?: P,
    }

    export interface IResponseAxios<T> {
        data: T,
        status: number,
        statusText: string,
        headers: any,
    }
    
    export interface IResponseData<T> {
        data: T,
        status: string,
        headers?: any,
    }
    
    export interface IServiceStatus<T> {
        phase: Enums.StatusType,
        error: IError | null,
        date: Date | null,
        data: T,
    }
}
