/**
 * @author Makhonin I.V.
 */
import moment from 'moment'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'
import { Schemes } from 'trader-diary-schemes'

import { ErrorResponse } from 'trader-diary-schemes'
import { defaultValues } from '../common/DefaultValues'

import {
    Config,
    GlobalUtil,
} from 'trader-diary-app'

/** ConverterMain - START */
export const ConverterMain = (data: any): Service.IMainResponse => {
    return defaultValues.MainResponse
}
/** ConverterMain - END */

/** ConverterNote - START */
export const ConverteNoteCreateRequest = (data: Service.INoteRequest): Schemes.ICallPostNoteRequest => {
    return {
        title: data.title,
        text: data.comment,
        files: data.fileList.map((value: Models.IFileInfo): Schemes.IFileIdItem => ({
            id: value.id,
        })),
    }
}

export const ConverterNoteListResponse = (data: Schemes.ICallGetNoteListResponse): Service.INoteListResponse | null => {
    if (!data) {
        GlobalUtil.logger.log(true, 'ConverterNoteListResponse: Empty data')
        return null
    }

    const result: Service.INoteListResponse = {
        data: data.data.map((value: Schemes.ICallGetNoteListDataItemResponse) => {
            return {
                id: value.id.toString(),
                date: new Date(value.createdAt),
                title: value.title,
                comment: value.text,
                fileList: value.files.map((valueFile: Schemes.IFileInfoItem) => ({
                    id: valueFile.id,
                    name: valueFile.name,
                })),
            }
        }),
        page: data.page,
        totalDataCount: data.total,
    }

    return result
}

export const ConverterNoteListParams = (data: Service.INoteListRequestParams): Schemes.ICallGetNoteListParams | null => {
    if (!data.page && !data.perPage) {
        GlobalUtil.logger.log(true, 'ConverterNoteListParams: Empty params')
        return null
    }

    return {
        page: data.page,
        per_page: data.perPage,
    }
}

export const ConverterNoteItemResponse = (
    data: Schemes.ICallPostNoteResponse
        | Schemes.ICallGetNoteResponse
        | Schemes.ICallPutNoteResponse
        | Schemes.ICallDeleteNoteResponse
): Service.INoteListResponseItem | null => {
    if (!data) {
        GlobalUtil.logger.log(true, 'ConverterNoteItemResponse: Empty data')
        return null
    }

    const result: Service.INoteListResponseItem = {
        id: data.id.toString(),
        date: data.createdAt,
        title: data.title,
        comment: data.text,
        fileList: data.files,
    }

    return result
}
/** ConverterNote - END */

/** ConverterLibrary - START */
export const ConverteLibraryCreateRequest = (data: Service.ILibraryRequest): Schemes.ICallPostBookRequest => {
    return {
        name: data.title,
        author: data.author,
        isRead: data.isRead,
    }
}

export const ConverterLibraryListResponse = (data: Schemes.ICallGetBookListResponse): Service.ILibraryListResponse | null => {
    if (data.data.length === 0) {
        GlobalUtil.logger.log(true, 'ConverterLibraryListResponse: Empty data')
        return null
    }

    const result: Service.ILibraryListResponse = {
        data: data.data.map((value: Schemes.ICallGetBookListDataItemResponse) => {
            return {
                id: value.id.toString(),
                title: value.name,
                author: value.author,
                isRead: value.isRead,
            }
        }),
        page: data.page,
        totalDataCount: data.total,
    }

    return result
}

export const ConverterLibraryListParams = (data: Service.ILibraryRequestParams): Schemes.ICallGetBookListParams | null => {
    if (!data.page && !data.perPage) {
        GlobalUtil.logger.log(true, 'ConverterLibraryListParams: Empty params')
        return null
    }

    return {
        page: data.page,
        per_page: data.perPage,
    }
}

export const ConverterLibraryItemResponse = (
    data: Schemes.ICallPostBookResponse
        | Schemes.ICallGetBookResponse
        | Schemes.ICallPutBookResponse
        | Schemes.ICallDeleteBookResponse
): Service.ILibraryListResponseItem | null => {
    if (!data) {
        GlobalUtil.logger.log(true, 'ConverterBookItemResponse: Empty data')
        return null
    }

    const result: Service.ILibraryListResponseItem = {
        id: data.id.toString(),
        title: data.name,
        author: data.author,
        isRead: data.isRead,
    }

    return result
}

export const ConverterLibraryDetailResponse = (data: Schemes.ICallPutBookReadResponse): Service.IDetail | null => {
    if (!data) {
        GlobalUtil.logger.log(true, 'ConverterBookDetailResponse: Empty data')
        return null
    }

    return {
        detail: data.detail,
        id: '',
    }
}
/** ConverterLibrary - END */

/** ConverterGoal - START */
export const ConverteGoalCreateRequest = (data: Service.IGoalRequest): Schemes.ICallPostTargetRequest => {
    return {
        title: data.title,
        text: data.text,
        comment: data.comment,
        commentTitle: data.commentTitle,
        executionDate: moment(data.endDate).format('YYYY-MM-DD'),
        files: data.fileList.map((value: Models.IFileInfo): Schemes.IFileIdItem => ({
            id: value.id,
        })),
    }
}

export const ConverterGoalListResponse = (data: Schemes.ICallGetTargetListResponse): Service.IGoalListResponse | null => {
    if (!data) {
        GlobalUtil.logger.log(true, 'ConverterGoalListResponse: Empty data')
        return null
    }

    const result: Service.IGoalListResponse = {
        data: data.data.map((value: Schemes.ICallGetTargetListDataItemResponse) => {
            return {
                id: value.id.toString(),
                startDate: new Date(value.createdAt),
                title: value.title,
                text: value.text,
                endDate: new Date(value.executionDate),
                commentTitle: value.commentTitle,
                comment: value.comment,
                fileList: value.files.map((valueFile: Schemes.IFileInfoItem) => ({
                    id: valueFile.id,
                    name: valueFile.name,
                })),
            }
        }),
        page: data.page,
        totalDataCount: data.total,
    }

    return result
}

export const ConverterGoalListParams = (data: Service.IGoalListRequestParams): Schemes.ICallGetTargetListParams | null => {
    if (!data.page && !data.perPage) {
        GlobalUtil.logger.log(true, 'ConverterGoalListParams: Empty params')
        return null
    }

    return {
        page: data.page,
        per_page: data.perPage,
    }
}

export const ConverterGoalItemResponse = (
    data: Schemes.ICallPostTargetResponse
        | Schemes.ICallGetTargetResponse
        | Schemes.ICallPutTargetResponse
        | Schemes.ICallDeleteTargetResponse
): Service.IGoalListResponseItem | null => {
    if (!data) {
        GlobalUtil.logger.log(true, 'ConverterGoalItemResponse: Empty data')
        return null
    }

    const result: Service.IGoalListResponseItem = {
        id: data.id.toString(),
        startDate: data.createdAt,
        title: data.title,
        text: data.text,
        endDate: new Date(data.executionDate),
        commentTitle: data.commentTitle,
        comment: data.comment,
        fileList: data.files,
    }

    return result
}

/** ConverterGoal - END */

/** ConverterWatch - START */
export const ConverteWatchCreateRequest = (data: Service.IWatchRequest): Schemes.ICallPostObservationRequest => {
    return {
        ticker: data.ticker,
        comment: data.comment,
        commentTitle: data.commentTitle,
        files: data.fileList.map((value: Models.IFileInfo): Schemes.IFileIdItem => ({
            id: value.id,
        })),
    }
}

export const ConverterWatchListResponse = (data: Schemes.ICallGetObservationListResponse): Service.IWatchListResponse | null => {
    if (!data) {
        GlobalUtil.logger.log(true, 'ConverterWatchList: Empty data')
        return null
    }

    const result: Service.IWatchListResponse = {
        data: data.data.map((value: Schemes.ICallGetObservationListDataItemResponse) => {
            return {
                id: value.id.toString(),
                date: new Date(value.createdAt),
                tiker: value.ticker,
                commentTitle: value.commentTitle,
                comment: value.comment,
                fileList: value.files.map((valueFile: Schemes.IFileInfoItem) => ({
                    id: valueFile.id,
                    name: valueFile.name,
                })),
            }
        }),
        page: data.page,
        totalDataCount: data.total,
    }

    return result
}

export const ConverterWatchListParams = (data: Service.IWatchListRequestParams): Schemes.ICallGetObservationListParams | null => {
    if (!data.page && !data.perPage) {
        GlobalUtil.logger.log(true, 'ConverterWatchListParams: Empty params')
        return null
    }

    return {
        page: data.page,
        per_page: data.perPage,
    }
}

export const ConverterWatchItemResponse = (
    data: Schemes.ICallPostObservationResponse
        | Schemes.ICallGetObservationResponse
        | Schemes.ICallPutObservationResponse
        | Schemes.ICallDeleteObservationResponse
): Service.IWatchListResponseItem | null => {
    if (!data) {
        GlobalUtil.logger.log(true, 'ConverterBookItemResponse: Empty data')
        return null
    }

    const result: Service.IWatchListResponseItem = {
        id: data.id.toString(),
        date: data.createdAt,
        tiker: data.ticker,
        commentTitle: data.commentTitle,
        comment: data.comment,
        fileList: data.files,
    }

    return result
}
/** ConverterWatch - END */

/** ConverterPrimaryTarget - START */
export const ConvertePrimaryTargetCreateRequest = (data: Service.IPrimaryTargetRequest): Schemes.ICallPostTargetPrimaryRequest => {
    return {
        title: data.title,
        imageId: data.imageId,
    }
}

export const ConverterPrimaryTargetResponse = (
    data: Schemes.ICallGetTargetPrimaryResponse
        | Schemes.ICallPostTargetPrimaryResponse
): Service.IPrimaryTargetResponse | null => {
    if (!data) {
        GlobalUtil.logger.log(true, 'ConverterBookItemResponse: Empty data')
        return null
    }

    const result: Service.IPrimaryTargetResponse = {
        id: data.id.toString(),
        title: data.title,
        imageUrl: `${Config.getUrl()}/files/${data.imageId}`,
        createdAt: data.createdAt,
        imageId: data.imageId,
    }

    return result
}
/** ConverterPrimaryTarget - END */

/** ConverterAccount - START */
export const ConverterBillRequest = (data: Service.IBillRequest): Schemes.ICallPostAccountRequest | Schemes.ICallPutAccountRequest => {
    return {
        title: data.title,
    }
}

export const ConverterBillListResponse = (data: Schemes.ICallGetAccountListResponse): Service.IBillListResponse | null => {
    if (data.data.length === 0) {
        GlobalUtil.logger.log(true, 'ConverterBillListResponse: Empty data')
        return null
    }

    const result: Service.IBillListResponse = {
        data: data.data.map((value: Schemes.ICallGetAccountListItemResponse) => {
            return {
                id: value.id.toString(),
                title: value.title,
            }
        }),
        page: data.page,
        totalDataCount: data.total,
    }

    return result
}

export const ConverterBillItemResponse = (
    data: Schemes.ICallPostAccountResponse
        | Schemes.ICallGetAccountResponse
        | Schemes.ICallPutAccountResponse
        | Schemes.ICallDeleteAccountResponse
): Service.IBillItemResponse | null => {
    if (!data) {
        GlobalUtil.logger.log(true, 'ConverterBillItemResponse: Empty data')
        return null
    }

    const result: Service.IBillItemResponse = {
        id: data.id.toString(),
        title: data.title,
    }

    return result
}

export const ConverterBill = (data: any): Service.IBillResponse => {
    return defaultValues.BillResponse
}
/** ConverterAccount - END */

/** ConverterExchange - END */
export const ConverteExchangeRequest = (data: Service.IExchangeRequest): Schemes.ICallPutExchangeRequest | Schemes.ICallPostExchangeRequest => {
    const request: Schemes.ICallPutExchangeRequest | Schemes.ICallPostExchangeRequest = {
        amount: data.amount,
    }

    if (data.inDate) {
        request.inDate = moment(data.inDate).format('YYYY-MM-DD')
    }
    if (data.inPrice) {
        request.inPrice = data.inPrice
    }
    if (data.outDate) {
        request.outDate = moment(data.outDate).format('YYYY-MM-DD')
    }
    if (data.outPrice) {
        request.outPrice = data.outPrice
    }

    return request
}

export const ConverterExchangeResponse = (
    data: Schemes.ICallGetExchangeResponse
        | Schemes.ICallPutExchangeResponse
        | Schemes.ICallDeleteExchangeResponse
        | Schemes.ICallPostExchangeResponse
): Service.IExchangeResponse | null => {
    if (!data) {
        GlobalUtil.logger.log(true, 'ConverterExchangeResponse: Empty data')
        return null
    }

    const result: Service.IExchangeResponse = {
        id: data.id.toString(),
        amount: data.amount,
        inPrice: data.inPrice ? data.inPrice : null,
        inDate: data.inDate ? new Date(data.inDate) : null,
        outPrice: data.outPrice ? data.outPrice : null,
        outDate: data.outDate ? new Date(data.outDate) : null,
        inSum: data.inSum ? data.inSum : null,
        outSum: data.outSum ? data.outSum : null,
    }

    return result
}
/** ConverterExchange - END */

/** ConverterBill - START */
export const ConvertePositionCreateRequest = (data: Service.IPositionRequest): Schemes.ICallPostPositionRequest => {
    const exchangeList: Schemes.ICallPostPositionExchangeItemRequest[] = data.exchangeList.map((value: Service.IPositionExchangeRequestItem) => {
        const request: Schemes.ICallPutExchangeRequest | Schemes.ICallPostExchangeRequest = {
            amount: value.amount,
        }

        if (value.inDate) {
            request.inDate =  moment(value.inDate).format('YYYY-MM-DD')
        }
        if (value.inPrice) {
            request.inPrice = value.inPrice
        }
        if (value.outDate) {
            request.outDate = moment(value.outDate).format('YYYY-MM-DD')
        }
        if (value.outPrice) {
            request.outPrice = value.outPrice
        }

        return request
    })

    return {
        ticker: data.ticker,
        currency: data.currency,
        isShort: data.isShort,
        spends: data.leverage,
        comment: data.comment,
        commentTitle: data.commentTitle,
        createdAt: data.date ? data.date : new Date(),
        files: data.fileList.map((value: Models.IFileInfo): Schemes.IFileIdItem => ({
            id: value.id,
        })),
        exchanges: exchangeList,
    }
}

export const ConvertePositionUpdateRequest = (data: Service.IPositionRequest): Schemes.ICallPutPositionRequest => {
    return {
        ticker: data.ticker,
        currency: data.currency,
        isShort: data.isShort,
        spends: data.leverage,
        comment: data.comment,
        commentTitle: data.commentTitle,
        createdAt: data.date ? data.date : new Date(),
        files: data.fileList.map((value: Models.IFileInfo): Schemes.IFileIdItem => ({
            id: value.id,
        })),
    }
}

export const ConverterPositionListResponse = (data: Schemes.ICallGetPositionListResponse): Service.IPositionListResponse | null => {
    if (!data) {
        GlobalUtil.logger.log(true, 'ConverterPositionListResponse: Empty data')
        return null
    }

    const result: Service.IPositionListResponse = {
        data: data.data.map((value: Schemes.ICallGetPositionListItemResponse) => {
            return {
                id: value.id.toString(),
                date: new Date(value.createdAt),
                ticker: value.ticker,
                currency: value.currency,
                isShort: value.isShort,
                leverage: value.spends,
                comment: value.comment,
                commentTitle: value.commentTitle,
                inDate: value.inDate ? new Date(value.inDate) : null,
                outDate: value.outDate ? new Date(value.outDate) : null,
                result: value.result,
                percent: value.percent,
                amount: value.amount,
                inAmount: value.inAmount,
                outAmount: value.outAmount,
                inPrice: value.inPrice,
                outPrice: value.outPrice,
                inSum: value.inSum,
                outSum: value.outSum,
                fee: value.fee,
                fileInfoList: value.files.map((valueFile: Schemes.IFileInfoItem) => ({
                    id: valueFile.id,
                    name: valueFile.name,
                })),
                exchangeList: value.exchanges.map((item: Schemes.ICallPostPositionExchangeItemResponse) => ({
                    id: item.id.toString(),
                    amount: item.amount,
                    inPrice: item.inPrice ? item.inPrice : null,
                    inDate: item.inDate ? new Date(item.inDate) : null,
                    outPrice: item.outPrice ? item.outPrice : null,
                    outDate: item.outDate ? new Date(item.outDate) : null,
                    inSum: item.inSum ? item.inSum : null,
                    outSum: item.outSum ? item.outSum : null,
                })),
            }
        }),
        page: data.page,
        totalDataCount: data.total,
    }

    return result
}

export const ConverterPositionListParams = (data: Service.IPositionListRequestParams): Schemes.ICallGetPositionListParams | null => {
    if (!data.page && !data.perPage) {
        GlobalUtil.logger.log(true, 'ConverterPositionListParams: Empty params')
        return null
    }

    return {
        page: data.page,
        per_page: data.perPage,
    }
}

export const ConverterPositionItemResponse = (
    data: Schemes.ICallPostPositionResponse
        | Schemes.ICallGetPositionResponse
        | Schemes.ICallPutPositionResponse
        | Schemes.ICallDeletePositionResponse
): Service.IPositionListResponseItem | null => {
    if (!data) {
        GlobalUtil.logger.log(true, 'ConverterPositionItemResponse: Empty data')
        return null
    }

    const result: Service.IPositionListResponseItem = {
        id: data.id.toString(),
        date: new Date(data.createdAt),
        ticker: data.ticker,
        currency: data.currency,
        isShort: data.isShort,
        leverage: data.spends,
        comment: data.comment,
        commentTitle: data.commentTitle,
        inDate: data.inDate ? new Date(data.inDate) : null,
        outDate: data.outDate ? new Date(data.outDate) : null,
        result: data.result,
        percent: data.percent,
        amount: data.amount,
        inAmount: data.inAmount,
        outAmount: data.outAmount,
        inPrice: data.inPrice,
        outPrice: data.outPrice,
        inSum: data.inSum,
        outSum: data.outSum,
        fee: data.fee,
        fileInfoList: data.files.map((valueFile: Schemes.IFileInfoItem) => ({
            id: valueFile.id,
            name: valueFile.name,
        })),
        exchangeList: data.exchanges.map((item: Schemes.ICallPostPositionExchangeItemResponse) => ({
            id: item.id.toString(),
            amount: item.amount,
            inPrice: item.inPrice ? item.inPrice : null,
            inDate: item.inDate ? new Date(item.inDate) : null,
            outPrice: item.outPrice ? item.outPrice : null,
            outDate: item.outDate ? new Date(item.outDate) : null,
            inSum: item.inSum ? item.inSum : null,
            outSum: item.outSum ? item.outSum : null,
        })),
    }

    return result
}
/** ConverterBill - END */

/** ConverterBillArchive - START */
export const ConverteArchiveCreateRequest = (data: Service.IArchiveRequest): Schemes.ICallPostArchiveRequest => {
    const request: Schemes.ICallPostArchiveRequest = {
        title: data.title,
        fromDate: moment(data.startDate).format('YYYY-MM-DD'),
        toDate: moment(data.endDate).format('YYYY-MM-DD'),
    }

    return request
}

export const ConverterArchiveListResponse = (data: Schemes.ICallGetArchiveListResponse): Service.IArchiveListResponse | null => {
    if (!data) {
        GlobalUtil.logger.log(true, 'ConverterArchiveListResponse: Empty data')
        return null
    }

    const result: Service.IArchiveListResponse = {
        data: data.data.map((value: Schemes.ICallGetArchiveListItemResponse) => {
            return {
                id: value.id.toString(),
                date: new Date(value.createdAt),
                title: value.title,
                startDate: new Date(value.fromDate),
                endDate: new Date(value.toDate),
            }
        }),
        page: data.page,
        totalDataCount: data.total,
    }

    return result
}

export const ConverterArchiveListParams = (data: Service.IArchiveListRequestParams): Schemes.ICallGetArchiveListParams | null => {
    if (!data.page && !data.perPage) {
        GlobalUtil.logger.log(true, 'ConverterArchiveListParams: Empty params')
        return null
    }

    return {
        page: data.page,
        per_page: data.perPage,
    }
}

export const ConverterArchiveResponse = (
    data: Schemes.ICallPostArchiveResponse
        | Schemes.ICallDeleteArchiveResponse
        | Schemes.ICallGetArchiveResponse
): Service.IArchiveResponse | null => {
    if (!data) {
        GlobalUtil.logger.log(true, 'ConverterArchiveResponse: Empty data')
        return null
    }

    const result: Service.IArchiveResponse = {
        id: data.id.toString(),
        date: new Date(data.createdAt),
        title: data.title,
        startDate: new Date(data.fromDate),
        endDate: new Date(data.toDate),
        positionList: data.positions.map((value: Schemes.ICallPostArchivePositionItemResponse) => {
            return {
                id: value.id.toString(),
                date: new Date(value.createdAt),
                ticker: value.ticker,
                currency: value.currency,
                isShort: value.isShort,
                leverage: value.spends,
                comment: value.comment,
                commentTitle: value.commentTitle,
                inDate: new Date(value.inDate),
                outDate: new Date(value.outDate),
                result: value.result,
                percent: value.percent,
                amount: value.amount,
                inAmount: value.inAmount,
                outAmount: value.outAmount,
                inPrice: value.inPrice,
                outPrice: value.outPrice,
                inSum: value.inSum,
                outSum: value.outSum,
                fee: value.fee,
                fileInfoList: value.files.map((valueFile: Schemes.IFileInfoItem) => ({
                    id: valueFile.id,
                    name: valueFile.name,
                })),
                exchangeList: value.exchanges.map((item: Schemes.ICallGetArchivePositionExchangeItemResponse) => ({
                    id: item.id.toString(),
                    amount: item.amount,
                    inPrice: item.inPrice ? item.inPrice : null,
                    inDate: item.inDate ? new Date(item.inDate) : null,
                    outPrice: item.outPrice ? item.outPrice : null,
                    outDate: item.outDate ? new Date(item.outDate) : null,
                    inSum: item.inSum ? item.inSum : null,
                    outSum: item.outSum ? item.outSum : null,
                })),
            }
        }),
    }

    return result
}
/** ConverterBillArchive - END */

/** ConverterStatistic - START */
export const ConverterStatistic = (data: Schemes.IStatisticResponse): Models.IStatisticDiagramItem[] => {
    return data.data.map((value: Schemes.IStatisticResponseItem) => {
        return {
            id: value.id,
            title: value.title,
            value: value.value,
        }
    })
}

export const ConverterStatisticSummary = (data: Schemes.ICallGetStatisticSummaryResponse): Service.IStatisticSummaryResponse => {
    const response: Service.IStatisticSummaryResponse = {
        lossPositionsCount: data.lossPositionsCount,
        totalLossSum: data.totalLossSum,
        profitPositionsCount: data.profitPositionsCount,
        profitTotalSum: data.profitTotalSum,
    }

    return response
}
export const ConverterStatisticSummaryParams = (data: Service.IStatisticSummaryRequestParams): Schemes.ICallGetStatisticSummaryParams | null => {
    if (!data.accountId && !data.currency && !data.fromDate && !data.toDate && !data.ticker) {
        GlobalUtil.logger.log(true, 'ConverterStatisticSummaryParams: Empty params')
        return null
    }

    return {
        account_id: data.accountId,
        ticker: data.ticker,
        currency: data.currency,
        from_date: data.fromDate ? moment(data.fromDate).format('YYYY-MM-DD').toString() : undefined,
        to_date: data.toDate ? moment(data.toDate).format('YYYY-MM-DD').toString() : undefined,
        hide_zero_currencies: data.hideZeroCurrencies,
    }
}

export const ConverterStatisticProfit = (data: Schemes.ICallGetStatisticProfitResponse): Service.IStatisticProfitResponse => {
    return data
}

export const ConverterStatisticProfitParams = (data: Service.IStatisticProfitRequestParams): Schemes.ICallGetStatisticProfitParams | null => {
    if (!data.ticker) {
        GlobalUtil.logger.log(true, 'ConverterStatisticProfitParams: Empty params')
        return null
    }

    return {
        account_id: data.accountId,
        ticker: data.ticker,
        currency: data.currency,
        from_date: data.fromDate ? moment(data.fromDate).format('YYYY-MM-DD').toString() : undefined,
        to_date: data.toDate ? moment(data.toDate).format('YYYY-MM-DD').toString() : undefined,
        hide_zero_currencies: data.hideZeroCurrencies,
    }
}

export const ConverterStatisticLongShort = (data: Schemes.ICallGetStatisticLongShortResponse): Service.IStatisticLongShortResponse => {
    return {
        longPositionsCount: data.longPositionsCount,
        shortPositionsCount: data.shortPositionsCount,
    }
}

export const ConverterStatisticLongShortParams = (data: Service.IStatisticLongShortRequestParams): Schemes.ICallGetStatisticLongShortParams | null => {
    if (!data.accountId && !data.currency && !data.fromDate && !data.toDate && !data.ticker) {
        GlobalUtil.logger.log(true, 'ConverterStatisticLongShortParams: Empty params')
        return null
    }

    return {
        account_id: data.accountId,
        ticker: data.ticker,
        currency: data.currency,
        from_date: data.fromDate ? moment(data.fromDate).format('YYYY-MM-DD').toString() : undefined,
        to_date: data.toDate ? moment(data.toDate).format('YYYY-MM-DD').toString() : undefined,
    }
}
/** ConverterStatistic - END */

/** ConverterTicker - START */
export const ConverterTickerResponse = (data: Schemes.ICallGetTickerListResponse): Service.ITickerResponseItem[] | null => {
    if (!data) {
        GlobalUtil.logger.log(true, 'ConverterTicker: Empty data')
        return null
    }

    return data.data.map((value: Schemes.ICallGetTickerListItemResponse) => {
        return {
            value: value.value
        }
    })
}

export const ConverterTickerParams = (data: Service.ITickerRequestParams): Schemes.ICallGetTickerListParams | null => {
    if (!data.accountId) {
        GlobalUtil.logger.log(true, 'ConverterTickerParams: Empty params')
        return null
    }

    return {
        account_id: data.accountId,
    }
}
/** ConverterTicker - END */

/** ConverterFile - START */
export const ConverterFileRequest = (data: Service.IFileRequest): FormData => {
    const formData = new FormData()

    formData.append('file', data.file, data.file.name)

    return formData
}

export const ConverterFileResponse = (data: any): any => {
    if (!data) {
        GlobalUtil.logger.log(true, 'ConverterFileResponse: Empty data')
        return null
    }

    return data
}

export const ConverterFileItemResponse = (
    data: Schemes.ICallPostFileResponse
        | Schemes.ICallPostFileResponse
        | Schemes.ICallPostFileResponse
        | Schemes.ICallPostFileResponse
): Service.IFileInfoResponse | null => {
    if (!data) {
        GlobalUtil.logger.log(true, 'ConverterFileItemResponse: Empty data')
        return null
    }

    const result: Service.IFileInfoResponse = {
        id: data.id,
        name: data.name,
        date: data.createdAt,
    }

    return result
}
/** ConverterFile - END */

/** ConverterError - START */
export const ConverterError = (data: ErrorResponse.IError): Service.IError  => {
    let message: string = ''
    let type: Enums.ErrorType = 'UnknownError'

    const code: number = data.response && data.response.status
        ? data.response.status
        : 0
    const detail: string | ErrorResponse.IError422Detail[] | null = data.response && data.response.data
        ? data.response.data.detail
        : null

    switch (code) {
        case 401:
            type = 'WrongJWTToken'
            break
        case 403:
            type = 'PermissionDenied'
            break
        case 404:
            type = 'ValuesNotFound'
            break
        case 422:
            type = 'ValidationError'
            break
        default:
            type = 'UnknownError'
            break
    }

    if (typeof detail === 'string') {
        message = detail
    } else if (Array.isArray(detail) && detail.length) {
        message = detail[0].msg
    } else {
        message = 'Unknown error! Please, contact to support.'
    }

    return {
        type: type,
        message: message,
    }
}
/** ConverterError - END */
