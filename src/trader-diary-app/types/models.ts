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

    export interface IAnyObject {
        [key: string]: any,
    }

    export interface IGlobalUtil {
        axios: <T>(
            url: string,
            method: Enums.RequestMethodType,
            data?: any, params?: any, headers?: any
        ) => Promise<T>,
        checkTime: ITimeCheck,
        logger: ILogger,
        classNames: (...classes: any) => string,
        cookie: ICookie,
    }

    export interface IOptionsCookie {
        path?: string,
        domain?: string,
        expires?: Date,
        maxAge?: number,
        secure?: boolean,
        samesite?: string,
        httpOnly?: boolean,
    }

    export interface ICookie {
        setCookie: (name: string, value: any, options?: IOptionsCookie) => void,
        getCookie: <T>(name: string, json?: boolean) => T | null,
        deleteCookie: (name: string) => void,
    }

    export interface ITimeCheck {
        performanceCheckStart: (performanceLabel: string) => void,
        performanceCheckStop: (performanceLabel: string, durationLimit: number, isMessage?: boolean) => void,
    }

    export interface ILogger {
        log: (isMessage: boolean, message?: any, ...optionalParams: any[]) => void,
        info: (isMessage: boolean, message?: any, ...optionalParams: any[]) => void,
        warning: (isMessage: boolean, message?: any, ...optionalParams: any[]) => void,
        error: (isMessage: boolean, message?: any, ...optionalParams: any[]) => void,
    }

    export interface IError {
        type: Enums.ErrorType,
        message: string,
    }

    interface IMockEnabled {
        /** Mock settings */
    }

    export interface IConfig {
        getEnveroment: () => Enums.EnveromentType,
        getUrl: () => string,
        getIsDevelopmentMode: () => boolean,
        getIsMockEnabled: () => IMockEnabled,
    }

    export interface IRootState {}
}
