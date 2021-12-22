declare module 'trader-diary-schemes' {
    export namespace ServiceName {
        export interface Request {}
        export interface Response {}
    }

    export namespace ErrorResponse {
        export interface IError {
            message: string,
            response: IErrorResponse,
            request: any,
        }
    
        interface IErrorResponse {
            data: IErrorResponseData,
            status: number,
            statusText: string,
        }
    
        interface IErrorResponseData {
            detail: string | IError422Detail[],
        }
    
        interface IError422Detail {
            loc: string[],
            msg: string,
            type: string,
        }
    }
}
