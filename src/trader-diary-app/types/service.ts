declare module 'trader-diary-service' {
    import { Enums } from 'trader-diary-enums'
    import { Models } from 'trader-diary-models'

    export namespace Service {
        interface IError {
            type: Enums.ErrorType,
            message: string,
        }

        interface IDetail {
            id: string,
            detail: string,
        }

        interface IFileId {
            id: string,
        }

        interface IFileRequest {
            file: File,
        }

        interface IFileUpdateRequest {
            name: string,
            path: string,
        }

        interface IFileInfoResponse {
            id: string,
            name: string,
            date: Date,
        }

        interface IFileInfo {
            id: string,
            name: string,
        }

        interface ISprinklerResponse {
            // FIXME - hide tslint error
            [key: string]: string,
        }

        interface IMainBillItem {
            id: string,
            title: string,
        }

        interface IMainResponse {
            mainGoal: string,
            billList: IMainBillItem[],
            image: string,
        }

        interface IBillResponseItem {
            id: string,
            tiker: string,
            dateBuy: Date,
            countBuy: number,
            costBuy: number,
            currency: string,
            tax: string,
            dateSell: Date,
            countSell: number,
            costSell: number,
            isShort: boolean,
            comment: string,
        }

        interface IBillResponse {
            data: IBillResponseItem[],
        }

        interface IBillArchiveResponse {
            data: IBillResponseItem[],
        }

        interface INoteResponse {
            data: INoteListResponseItem[],
        }

        interface ILibraryRequest {
            title: string,
            author: string,
            isRead: boolean,
        }

        interface ILibraryListResponseItem {
            id: string,
            title: string,
            author: string,
            isRead: boolean,
        }

        interface ILibraryListResponse {
            data: ILibraryListResponseItem[],
            page: number,
            totalDataCount: number,
        }

        interface ILibraryRequestParams {
            page?: number,
            perPage?: number,
        }

        interface IGoalResponseItem {
            id: string,
            date: Date,
            goalText: string,
            comment: string,
            finishDate: Date,
            otherComment: string,
        }

        interface IGoalResponse {
            data: IGoalResponseItem[],
        }

        interface IWatchRequest {
            ticker: string,
            comment: string,
            commentTitle: string,
            fileList: Models.IFileInfo[],
        }

        interface IWatchListResponseItem {
            id: string,
            date: Date,
            tiker: string,
            commentTitle: string,
            comment: string,
            fileList: IFileInfo[] | null,
        }

        interface IWatchListResponse {
            data: IWatchListResponseItem[],
            page: number,
            totalDataCount: number,
        }

        interface IWatchListRequestParams {
            page?: number,
            perPage?: number,
        }

        interface IPrimaryTargetRequest {
            title: string,
            imageId: string,
        }

        interface IPrimaryTargetResponse {
            id: string,
            createdAt: Date,
            title: string,
            imageUrl: string,
            imageId: string,
        }

        interface IBillRequest {
            title: string,
        }

        interface IBillItemResponse {
            id: string,
            title: string,
        }

        interface IBillListResponse {
            data: IBillItemResponse[],
            page: number,
            totalDataCount: number,
        }

        interface INoteRequest {
            title: string,
            comment: string,
            fileList: Models.IFileInfo[],
        }

        interface INoteListResponseItem {
            id: string,
            date: Date,
            title: string,
            comment: string,
            fileList: IFileInfo[] | null,
        }

        interface INoteListResponse {
            data: INoteListResponseItem[],
            page: number,
            totalDataCount: number,
        }

        interface INoteListRequestParams {
            page?: number,
            perPage?: number,
        }

        interface IGoalRequest {
            title: string,
            text: string,
            comment: string,
            commentTitle: string,
            endDate: Date,
            fileList: Models.IFileInfo[],
        }

        interface IGoalListResponseItem {
            id: string,
            startDate: Date,
            title: string,
            text: string,
            comment: string,
            commentTitle: string,
            endDate: Date,
            fileList: IFileInfo[] | null,
        }

        interface IGoalListResponse {
            data: IGoalListResponseItem[],
            page: number,
            totalDataCount: number,
        }

        interface IGoalListRequestParams {
            page?: number,
            perPage?: number,
        }

        interface IPositionExchangeRequestItem {
            amount: number,
            inPrice: number | null,
            inDate: Date | null,
            outPrice: number | null,
            outDate: Date | null,
        }

        interface IPositionRequest {
            ticker: string,
            currency: string,
            isShort: boolean,
            leverage: number,
            comment: string,
            commentTitle: string,
            date: Date | null,
            exchangeList: IPositionExchangeRequestItem[],
            fileList: Models.IFileInfo[],
        }

        interface IPositionListExchangesResponseItem {
            id: string,
            amount: number,
            inPrice: number | null,
            inDate: Date | null,
            outPrice: number | null,
            outDate: Date | null,
            inSum: number | null,
            outSum: number | null,
        }

        interface IPositionListResponseItem {
            id: string,
            date: Date | null,
            ticker: string,
            currency: string,
            isShort: boolean,
            leverage: number,
            comment: string,
            commentTitle: string,
            inDate: Date | null,
            outDate: Date | null,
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
            fileInfoList: IFileInfo[] | null,
            exchangeList: IPositionListExchangesResponseItem[] | null,
        }

        interface IPositionListResponse {
            data: IPositionListResponseItem[],
            page: number,
            totalDataCount: number,
        }

        interface IPositionListRequestParams {
            page?: number,
            perPage?: number,
        }

        interface IExchangeRequest {
            amount: number,
            inPrice: number | null,
            inDate: Date | null,
            outPrice: number | null,
            outDate: Date | null,
        }

        interface IExchangeResponse {
            id: string,
            amount: number,
            inPrice: number | null,
            inDate: Date | null,
            outPrice: number | null,
            outDate: Date | null,
            inSum: number | null,
            outSum: number | null,
        }

        interface IArchiveRequest {
            title: string,
            startDate: Date,
            endDate: Date,
        }

        interface IArchiveExchangeResponseItem {
            id: string,
            amount: number,
            inPrice: number | null,
            inDate: Date | null,
            outPrice: number | null,
            outDate: Date | null,
            inSum: number | null,
            outSum: number | null,
        }

        interface IArchiveResponseItem {
            id: string,
            date: Date,
            ticker: string,
            currency: string,
            isShort: boolean,
            leverage: number,
            comment: string,
            commentTitle: string,
            fileInfoList: Models.IFileInfo[] | null,
            inDate: Date,
            outDate: Date,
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
            exchangeList: IArchiveExchangeResponseItem[] | null,
        }

        interface IArchiveResponse {
            id: string,
            date: Date,
            title: string,
            startDate: Date,
            endDate: Date,
            positionList: IArchiveResponseItem[],
        }

        interface IArchiveListResponseItem {
            id: string,
            date: Date,
            title: string,
            startDate: Date,
            endDate: Date,
        }

        interface IArchiveListResponse {
            data: IArchiveListResponseItem[],
            page: number,
            totalDataCount: number,
        }

        interface IArchiveListRequestParams {
            page?: number,
            perPage?: number,
        }

        interface IStatisticSummaryResponseItem {
            currency: string,
            value: number,
        }

        interface IStatisticSummaryResponse {
            lossPositionsCount: number,
            totalLossSum: IStatisticSummaryResponseItem[],
            profitPositionsCount: number,
            profitTotalSum: IStatisticSummaryResponseItem[],
        }

        interface IStatisticSummaryRequestParams {
            accountId?: number,
            ticker?: string,
            currency?: string,
            fromDate?: Date | null,
            toDate?: Date | null,
            hideZeroCurrencies?: boolean,
        }

        interface IStatisticProfitResponseItem {
            currency: string,
            value: number,
        }

        interface IStatisticProfitResponse {
            data: IStatisticProfitResponseItem[],
        }

        interface IStatisticProfitRequestParams {
            accountId?: number,
            ticker: string,
            currency?: string,
            fromDate?: Date | null,
            toDate?: Date | null,
            hideZeroCurrencies?: boolean,
        }

        interface IStatisticLongShortResponse {
            longPositionsCount: number,
            shortPositionsCount: number,
        }

        interface IStatisticLongShortRequestParams {
            accountId?: number,
            ticker?: string,
            currency?: string,
            fromDate?: Date | null,
            toDate?: Date | null,
        }

        interface ITickerResponseItem {
            value: string,
        }

        interface ITickerRequestParams {
            accountId?: number,
        }
    }
}
