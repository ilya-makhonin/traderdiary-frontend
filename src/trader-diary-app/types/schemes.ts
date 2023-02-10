declare module 'trader-diary-schemes' {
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

    export namespace Schemes {
        interface IStatisticResponseItem {
            id: string,
            title: string,
            value: number,
        }

        interface IStatisticResponse {
            data: IStatisticResponseItem[],
        }

        interface IFileInfoItem {
            id: string,
            name: string,
            createdAt: Date,
        }

        interface IFileIdItem {
            id: string,
        }

        /** Book Schemes - START */
        interface ICallGetBookListRequest {}
        interface ICallGetBookListDataItemResponse {
            id: number,
            createdAt: Date,
            name: string,
            author: string,
            isRead: boolean,
        }
        interface ICallGetBookListResponse {
            data: ICallGetBookListDataItemResponse[],
            page: number,
            perPage: number,
            total: number,
        }
        interface ICallGetBookListParams {
            page?: number,
            per_page?: number,
        }

        interface ICallPostBookRequest {
            name: string,
            author: string,
            isRead: boolean,
        }
        interface ICallPostBookResponse {
            id: 0,
            createdAt: Date,
            name: string,
            author: string,
            isRead: boolean,
        }

        interface ICallGetBookRequest {}
        interface ICallGetBookResponse {
            id: number,
            createdAt: Date,
            name: string,
            author: string,
            isRead: boolean,
        }

        interface ICallPutBookRequest {
            name: string,
            author: string,
            isRead: boolean,
        }
        interface ICallPutBookResponse {
            id: number,
            createdAt: Date,
            name: string,
            author: string,
            isRead: boolean,
        }

        interface ICallDeleteBookRequest {}
        interface ICallDeleteBookResponse {
            id: number,
            createdAt: Date,
            name: string,
            author: string,
            isRead: boolean,
        }

        interface ICallPutBookReadRequest {}
        interface ICallPutBookReadResponse {
            detail: string,
        }
        /** Book Schemes - END */

        /** Observation Schemes - START */
        interface ICallGetObservationListRequest {}
        interface ICallGetObservationListDataItemResponse {
            id: number,
            createdAt: Date,
            ticker: string,
            comment: string,
            commentTitle: string,
            files: IFileInfoItem[],
        }
        interface ICallGetObservationListResponse {
            data: ICallGetObservationListDataItemResponse[],
            page: number,
            perPage: number,
            total: number,
        }
        interface ICallGetObservationListParams {
            page?: number,
            per_page?: number,
        }

        interface ICallPostObservationRequest {
            ticker: string,
            comment: string,
            commentTitle: string,
            files: IFileIdItem[],
        }
        interface ICallPostObservationResponse {
            id: number,
            createdAt: Date,
            ticker: string,
            comment: string,
            commentTitle: string,
            files: IFileInfoItem[],
        }

        interface ICallGetObservationRequest {}
        interface ICallGetObservationResponse {
            id: number,
            createdAt: Date,
            ticker: string,
            comment: string,
            commentTitle: string,
            files: IFileInfoItem[],
        }

        interface ICallPutObservationRequest {
            ticker: string,
            comment: string,
            commentTitle: string,
            files: IFileIdItem[],
        }
        interface ICallPutObservationResponse {
            id: number,
            createdAt: Date,
            ticker: string,
            comment: string,
            commentTitle: string,
            files: IFileInfoItem[],
        }

        interface ICallDeleteObservationRequest {}
        interface ICallDeleteObservationResponse {
            id: number,
            createdAt: Date,
            ticker: string,
            comment: string,
            commentTitle: string,
            files: IFileInfoItem[],
        }
        /** Observation Schemes - END */

        /** Note Schemes - START */
        interface ICallGetNoteListRequest {}
        interface ICallGetNoteListDataItemResponse {
            id: number,
            createdAt: Date,
            title: string,
            text: string,
            files: IFileInfoItem[],
        }
        interface ICallGetNoteListResponse {
            data: ICallGetNoteListDataItemResponse[],
            page: number,
            perPage: number,
            total: number,
        }
        interface ICallGetNoteListParams {
            page?: number,
            per_page?: number,
        }

        interface ICallPostNoteRequest {
            title: string,
            text: string,
            files: IFileIdItem[],
        }
        interface ICallPostNoteResponse {
            id: number,
            createdAt: Date,
            title: string,
            text: string,
            files: IFileInfoItem[],
        }

        interface ICallGetNoteRequest {}
        interface ICallGetNoteResponse {
            id: number,
            createdAt: Date,
            title: string,
            text: string,
            files: IFileInfoItem[],
        }

        interface ICallPutNoteRequest {
            title: string,
            text: string,
            files: IFileIdItem[],
        }
        interface ICallPutNoteResponse {
            id: number,
            createdAt: Date,
            title: string,
            text: string,
            files: IFileInfoItem[],
        }

        interface ICallDeleteNoteRequest {}
        interface ICallDeleteNoteResponse {
            id: number,
            createdAt: Date,
            title: string,
            text: string,
            files: IFileInfoItem[],
        }
        /** Note Schemes - END */

        /** File Schemes - START */
        interface ICallGetFileRequest {}
        interface ICallGetFileResponse {}

        interface ICallPutFileRequest {
            name: string,
            path: string,
        }
        interface ICallPutFileResponse {
            id: string,
            name: string,
            createdAt: Date,
        }

        interface ICallDeleteFileRequest {}
        interface ICallDeleteFileResponse {
            id: string,
            name: string,
            createdAt: Date,
        }

        interface ICallGetFileInfoRequest {}
        interface ICallGetFileInfoResponse {
            id: string,
            name: string,
            createdAt: Date,
        }

        interface ICallPostFileRequest {}
        interface ICallPostFileResponse {
            id: string,
            name: string,
            createdAt: Date,
        }
        /** File Schemes - END */

        /** Target Schemes - START */
        interface ICallGetTargetListRequest {}
        interface ICallGetTargetListDataItemResponse {
            id: number,
            createdAt: Date,
            title: string,
            text: string,
            comment: string,
            commentTitle: string,
            executionDate: string,
            files: IFileInfoItem[],
        }
        interface ICallGetTargetListResponse {
            data: ICallGetTargetListDataItemResponse[],
            page: number,
            perPage: number,
            total: number,
        }
        interface ICallGetTargetListParams {
            page?: number,
            per_page?: number,
        }

        interface ICallPostTargetRequest {
            title: string,
            text: string,
            comment: string,
            commentTitle: string,
            executionDate: string,
            files: IFileIdItem[],
        }
        interface ICallPostTargetResponse {
            id: number,
            createdAt: Date,
            title: string,
            text: string,
            comment: string,
            commentTitle: string,
            executionDate: string,
            files: IFileInfoItem[],
        }

        interface ICallGetTargetRequest {}
        interface ICallGetTargetResponse {
            id: number,
            createdAt: Date,
            title: string,
            text: string,
            comment: string,
            commentTitle: string,
            executionDate: string,
            files: IFileInfoItem[],
        }

        interface ICallPutTargetRequest {
            title: string,
            text: string,
            comment: string,
            commentTitle: string,
            executionDate: string,
            files: IFileIdItem[],
        }
        interface ICallPutTargetResponse {
            id: number,
            createdAt: Date,
            title: string,
            text: string,
            comment: string,
            commentTitle: string,
            executionDate: string,
            files: IFileInfoItem[],
        }

        interface ICallDeleteTargetRequest {}
        interface ICallDeleteTargetResponse {
            id: number,
            createdAt: Date,
            title: string,
            text: string,
            comment: string,
            commentTitle: string,
            executionDate: string,
            files: IFileInfoItem[],
        }
        /** Target Schemes - END */

        /** Target Primary Schemes - START */
        interface ICallGetTargetPrimaryRequest {}
        interface ICallGetTargetPrimaryResponse {
            id: number,
            createdAt: Date,
            title: string,
            imageId: string,
            image: {
                id: string,
                name: string,
                createdAt: Date,
            },
        }

        interface ICallPostTargetPrimaryRequest {
            title: string,
            imageId: string,
        }
        interface ICallPostTargetPrimaryResponse {
            id: number,
            createdAt: Date,
            title: string,
            imageId: string,
            image: {
                id: string,
                name: string,
                createdAt: Date,
            },
        }
        /** Target Primary Schemes - END */

        /** Ticker Schemes - START */
        interface ICallGetTickerListRequest {}
        interface ICallGetTickerListItemResponse {
            value: string,
        }
        interface ICallGetTickerListResponse {
            data: ICallGetTickerListItemResponse[],
        }
        interface ICallGetTickerListParams {
            account_id?: number,
        }
        /** Ticker Schemes - END */

        /** Account Schemes - START */
        interface ICallGetAccountListRequest {}
        interface ICallGetAccountListItemResponse {
            id: number,
            title: string,
        }
        interface ICallGetAccountListResponse {
            data: ICallGetAccountListItemResponse[],
            page: number,
            perPage: number,
            total: number,
        }
        interface ICallGetAccountListParams {
            page?: number,
            per_page?: number,
        }

        interface ICallPostAccountRequest {
            title: string,
        }
        interface ICallPostAccountResponse {
            id: number,
            title: string,
        }

        interface ICallGetAccountRequest {}
        interface ICallGetAccountResponse {
            id: number,
            title: string,
        }

        interface ICallPutAccountRequest {
            title: string,
        }
        interface ICallPutAccountResponse {
            id: number,
            title: string,
        }

        interface ICallDeleteAccountRequest {}
        interface ICallDeleteAccountResponse {
            id: number,
            title: string,
        }
        /** Account Schemes - END */

        /** Position Schemes - START */
        interface ICallGetPositionListRequest {}
        interface ICallPostPositionExchangeItemResponse {
            id: number,
            amount: number,
            inPrice?: number,
            inDate?: string,
            outPrice?: number,
            outDate?: string,
            inSum?: number,
            outSum?: number,
        }
        interface ICallGetPositionListItemResponse {
            id: number,
            createdAt: Date,
            ticker: string,
            currency: string,
            isShort: boolean,
            spends: number,
            comment: string,
            commentTitle: string,
            inDate: string,
            outDate: string,
            result: number,
            percent: number,
            amount: number,
            inAmount: number,
            outAmount: number,
            inPrice: number,
            outPrice: number,
            inSum: number,
            outSum: number,
            fee: number,
            files: IFileInfoItem[],
            exchanges: ICallPostPositionExchangeItemResponse[],
        }
        interface ICallGetPositionListResponse {
            data: ICallGetPositionListItemResponse[],
            page: number,
            perPage: number,
            total: number,
        }
        interface ICallGetPositionListParams {
            page?: number,
            per_page?: number,
        }

        interface ICallPostPositionExchangeItemRequest {
            amount: number,
            inPrice?: number,
            inDate?: string,
            outPrice?: number,
            outDate?: string,
        }
        interface ICallPostPositionRequest {
            ticker: string,
            currency: string,
            isShort: boolean,
            spends: number,
            comment: string,
            commentTitle: string,
            createdAt: Date,
            files: IFileIdItem[],
            exchanges: ICallPostPositionExchangeItemRequest[],
        }
        interface ICallPostPositionResponse {
            id: number,
            createdAt: Date,
            ticker: string,
            currency: string,
            isShort: boolean,
            spends: number,
            comment: string,
            commentTitle: string,
            files: IFileInfoItem[],
            inDate: string,
            outDate: string,
            result: number,
            percent: number,
            amount: number,
            inAmount: number,
            outAmount: number,
            inPrice: number,
            outPrice: number,
            inSum: number,
            outSum: number,
            fee: number,
            exchanges: ICallPostPositionExchangeItemResponse[],
        }

        interface ICallGetPositionRequest {}
        interface ICallGetPositionResponse {
            id: number,
            createdAt: Date,
            ticker: string,
            currency: string,
            isShort: boolean,
            spends: number,
            comment: string,
            commentTitle: string,
            files: IFileInfoItem[],
            inDate: string,
            outDate: string,
            result: number,
            percent: number,
            amount: number,
            inAmount: number,
            outAmount: number,
            inPrice: number,
            outPrice: number,
            inSum: number,
            outSum: number,
            fee: number,
            exchanges: ICallPostPositionExchangeItemResponse[],
        }

        interface ICallPutPositionRequest {
            ticker: string,
            currency: string,
            isShort: boolean,
            spends: number,
            comment: string,
            commentTitle: string,
            createdAt: Date,
            files: IFileIdItem[],
        }
        interface ICallPutPositionResponse {
            id: number,
            createdAt: Date,
            ticker: string,
            currency: string,
            isShort: boolean,
            spends: number,
            comment: string,
            commentTitle: string,
            files: IFileInfoItem[],
            inDate: string,
            outDate: string,
            result: number,
            percent: number,
            amount: number,
            inAmount: number,
            outAmount: number,
            inPrice: number,
            outPrice: number,
            inSum: number,
            outSum: number,
            fee: number,
            exchanges: ICallPostPositionExchangeItemResponse[],
        }

        interface ICallDeletePositionRequest {}
        interface ICallDeletePositionResponse {
            id: number,
            createdAt: Date,
            ticker: string,
            currency: string,
            isShort: boolean,
            spends: number,
            comment: string,
            commentTitle: string,
            files: IFileInfoItem[],
            inDate: string,
            outDate: string,
            result: number,
            percent: number,
            amount: number,
            inAmount: number,
            outAmount: number,
            inPrice: number,
            outPrice: number,
            inSum: number,
            outSum: number,
            fee: number,
            exchanges: ICallPostPositionExchangeItemResponse[],
        }
        /** Position Schemes - END */

        /** Archive Schemes - START */
        interface ICallGetArchiveListRequest {}
        interface ICallGetArchiveListItemResponse {
            id: number,
            createdAt: Date,
            title: string,
            fromDate: string,
            toDate: string,
        }
        interface ICallGetArchiveListResponse {
            data: ICallGetArchiveListItemResponse[],
            page: 0,
            perPage: 0,
            total: 0
        }
        interface ICallGetArchiveListParams {
            page?: number,
            per_page?: number,
        }

        interface ICallGetArchiveRequest {}
        interface ICallGetArchivePositionExchangeItemResponse {
            id: number,
            amount: number,
            inPrice: number | null,
            inDate: string | null,
            outPrice: number | null,
            outDate: string | null,
            inSum: number | null,
            outSum: number | null,
        }
        interface ICallGetArchivePositionItemResponse {
            id: number,
            createdAt: Date,
            ticker: string,
            currency: string,
            isShort: boolean,
            spends: number,
            comment: string,
            commentTitle: string,
            files: IFileInfoItem[],
            inDate: string,
            outDate: string,
            result: number,
            percent: number,
            amount: number,
            inAmount: number,
            outAmount: number,
            inPrice: number,
            outPrice: number,
            inSum: number,
            outSum: number,
            fee: number,
            exchanges: ICallGetArchivePositionExchangeItemResponse[],
        }
        interface ICallGetArchiveResponse {
            id: number,
            createdAt: Date,
            title: string,
            fromDate: string,
            toDate: string,
            positions: ICallGetArchivePositionItemResponse[],
        }

        interface ICallDeleteArchiveRequest {}
        interface ICallDeleteArchivePositionExchangeItemResponse {
            id: number,
            amount: number,
            inPrice: number | null,
            inDate: string | null,
            outPrice: number | null,
            outDate: string | null,
            inSum: number | null,
            outSum: number | null,
        }
        interface ICallDeleteArchivePositionItemResponse {
            id: number,
            createdAt: Date,
            ticker: string,
            currency: string,
            isShort: boolean,
            spends: number,
            comment: string,
            commentTitle: string,
            files: IFileInfoItem[],
            inDate: string,
            outDate: string,
            result: number,
            percent: number,
            amount: number,
            inAmount: number,
            outAmount: number,
            inPrice: number,
            outPrice: number,
            inSum: number,
            outSum: number,
            fee: number,
            exchanges: ICallDeleteArchivePositionExchangeItemResponse[],
        }
        interface ICallDeleteArchiveResponse {
            id: number,
            createdAt: Date,
            title: string,
            fromDate: string,
            toDate: string,
            positions: ICallDeleteArchivePositionItemResponse[],
        }

        interface ICallPostArchiveRequest {
            title: string,
            fromDate: string,
            toDate: string,
        }
        interface ICallPostArchivePositionExchangeItemResponse {
            id: number,
            amount: number,
            inPrice: number | null,
            inDate: string | null,
            outPrice: number | null,
            outDate: string | null,
            inSum: number | null,
            outSum: number | null,
        }
        interface ICallPostArchivePositionItemResponse {
            id: number,
            createdAt: Date,
            ticker: string,
            currency: string,
            isShort: boolean,
            spends: number,
            comment: string,
            commentTitle: string,
            files: IFileInfoItem[],
            inDate: string,
            outDate: string,
            result: number,
            percent: number,
            amount: number,
            inAmount: number,
            outAmount: number,
            inPrice: number,
            outPrice: number,
            inSum: number,
            outSum: number,
            fee: number,
            exchanges: ICallPostArchivePositionExchangeItemResponse[],
        }
        interface ICallPostArchiveResponse {
            id: number,
            createdAt: Date,
            title: string,
            fromDate: string,
            toDate: string,
            positions: ICallPostArchivePositionItemResponse[],
        }
        /** Archive Schemes - END */

        /** Exchange Schemes - START */
        interface ICallGetExchangeRequest {}
        interface ICallGetExchangeResponse {
            id: number,
            amount: number,
            inPrice?: number,
            inDate?: Date,
            outPrice?: number,
            outDate?: Date,
            inSum?: number,
            outSum?: number,
        }

        interface ICallPutExchangeRequest {
            amount: number,
            inPrice?: number,
            inDate?: string,
            outPrice?: number,
            outDate?: string,
        }
        interface ICallPutExchangeResponse {
            id: number,
            amount: number,
            inPrice?: number,
            inDate?: Date,
            outPrice?: number,
            outDate?: Date,
            inSum?: number,
            outSum?: number,
        }

        interface ICallDeleteExchangeRequest {}
        interface ICallDeleteExchangeResponse {
            id: number,
            amount: number,
            inPrice?: number,
            inDate?: Date,
            outPrice?: number,
            outDate?: Date,
            inSum?: number,
            outSum?: number,
        }

        interface ICallPostExchangeRequest {
            amount: number,
            inPrice?: number,
            inDate?: string,
            outPrice?: number,
            outDate?: string,
        }
        interface ICallPostExchangeResponse {
            id: number,
            amount: number,
            inPrice?: number,
            inDate?: Date,
            outPrice?: number,
            outDate?: Date,
            inSum?: number,
            outSum?: number,
        }
        /** Exchange Schemes - END */

        /** Statistic Schemes - START */
        interface ICallGetStatisticSummaryRequest {}
        interface ICallGetStatisticSummaryItemResponse {
            currency: string,
            value: number,
        }
        interface ICallGetStatisticSummaryResponse {
            lossPositionsCount: number,
            totalLossSum: ICallGetStatisticSummaryItemResponse[],
            profitPositionsCount: number,
            profitTotalSum: ICallGetStatisticSummaryItemResponse[],
        }
        interface ICallGetStatisticSummaryParams {
            account_id?: number,
            ticker?: string,
            currency?: string,
            from_date?: string,
            to_date?: string,
            hide_zero_currencies?: boolean,
        }

        interface ICallGetStatisticProfitRequest {}
        interface ICallGetStatisticProfitItemResponse {
            currency: string,
            value: number,
        }
        interface ICallGetStatisticProfitResponse {
            data: ICallGetStatisticProfitItemResponse[],
        }
        interface ICallGetStatisticProfitParams {
            account_id?: number,
            ticker: string,
            currency?: string,
            from_date?: string,
            to_date?: string,
            hide_zero_currencies?: boolean,
        }

        interface ICallGetStatisticLongShortRequest {}
        interface ICallGetStatisticLongShortResponse {
            longPositionsCount: number,
            shortPositionsCount: number,
        }
        interface ICallGetStatisticLongShortParams {
            account_id?: number,
            ticker?: string,
            currency?: string,
            from_date?: string,
            to_date?: string,
        }
        /** Statistic Schemes - END */
    }
}
