/**
 * Thunk of Bill container.
 *
 * @author Makhonin I.V.
 */

import {
    Config,
    GlobalUtil,
} from 'trader-diary-app'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'
import { Schemes } from 'trader-diary-schemes'
import { State } from 'trader-diary-app'

import { defaultValues } from '../../common/DefaultValues'

import * as Converters from '../../modules/Converters'

import * as actionBill from '../action/ActionBill'

import * as util from '../../common/Util'

import * as BillMock from '../../mock/MockBill'
import * as FileMock from '../../mock/MockFile'

const isDev: boolean = Config.getIsDevelopmentMode()
const isMockEnabled: boolean = Config.getIsMockEnabled().isEnabledBillMock

export const getInstanceReducerState = (state: State.IRootState): State.IBillState => {
    return state.reducerBill
}

export const performInputNewPositionRow = (inputNewPositionRow: Models.IPositionOnChangeNewRowData | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk performInputNewPositionRow before execute code. */
    /* END - Container Bill thunk performInputNewPositionRow before execute code. */

    dispatch(actionBill.performInputNewPositionRow(inputNewPositionRow))

    /* START - Container Bill thunk performInputNewPositionRow after execute code. */
    if (inputNewPositionRow) {
        if (inputNewPositionRow.fileList.length > 0) {
            dispatch(performInputFileListForUpload({
                rowId: '',
                fileList: inputNewPositionRow.fileList,
            }))
            return
        }

        dispatch(performInputPositionRow({
            id: '',
            ticker: inputNewPositionRow.ticker,
            currency: inputNewPositionRow.currency,
            isShort: inputNewPositionRow.isShort,
            leverage: inputNewPositionRow.leverage,
            comment: inputNewPositionRow.comment,
            commentTitle: inputNewPositionRow.commentTitle,
            date: inputNewPositionRow.date,
            exchangeList: inputNewPositionRow.exchangeList,
            fileList: [],
            isNewRow: true,
        }))
    }
    /* END - Container Bill thunk performInputNewPositionRow after execute code. */

}

export const performInputFileListForUpload = (inputFileListForUpload: Models.IFileListForUpload | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk performInputFileListForUpload before execute code. */
    /* END - Container Bill thunk performInputFileListForUpload before execute code. */

    dispatch(actionBill.performInputFileListForUpload(inputFileListForUpload))

    /* START - Container Bill thunk performInputFileListForUpload after execute code. */
    {
        dispatch(callPostFileListUpload())
    }
    /* END - Container Bill thunk performInputFileListForUpload after execute code. */

}

export const performInputUploadedFileList = (inputUploadedFileList: Models.IUploadedFileListData | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk performInputUploadedFileList before execute code. */
    /* END - Container Bill thunk performInputUploadedFileList before execute code. */

    dispatch(actionBill.performInputUploadedFileList(inputUploadedFileList))

    /* START - Container Bill thunk performInputUploadedFileList after execute code. */
    if (inputUploadedFileList) {
        const data: Models.IUploadedFileListData = inputUploadedFileList

        if (inputUploadedFileList.rowId && reducerState.positionTotalData) {
            const updateRow: Models.IPositionTotalDataItem | undefined = reducerState.positionTotalData.data.find((value: Models.IPositionTotalDataItem) => {
                return value.id === data.rowId
            })

            if (updateRow && data.fileList) {
                dispatch(performInputPositionRow({
                    id: updateRow.id,
                    ticker: updateRow.ticker,
                    currency: updateRow.currency,
                    isShort: updateRow.isShort,
                    leverage: updateRow.leverage,
                    comment: updateRow.comment,
                    commentTitle: updateRow.commentTitle,
                    date: updateRow.date,
                    exchangeList: updateRow.exchangeList ? updateRow.exchangeList : [],
                    fileList: util.concateFileList(updateRow.fileInfoList, data.fileList),
                    isNewRow: false,
                }))
            }
        }  else if (reducerState.inputNewPositionRow) {
            dispatch(performInputPositionRow({
                id: '',
                ticker: reducerState.inputNewPositionRow.ticker,
                currency: reducerState.inputNewPositionRow.currency,
                isShort: reducerState.inputNewPositionRow.isShort,
                leverage: reducerState.inputNewPositionRow.leverage,
                comment: reducerState.inputNewPositionRow.comment,
                commentTitle: reducerState.inputNewPositionRow.commentTitle,
                date: reducerState.inputNewPositionRow.date,
                exchangeList: reducerState.inputNewPositionRow.exchangeList,
                fileList: util.convertFileList(data.fileList),
                isNewRow: true,
            }))
        }
    }
    /* END - Container Bill thunk performInputUploadedFileList after execute code. */

}

export const performInputPositionRow = (inputPositionRow: Models.IPositionOnChangeData | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk performInputPositionRow before execute code. */
    /* END - Container Bill thunk performInputPositionRow before execute code. */

    dispatch(actionBill.performInputPositionRow(inputPositionRow))

    /* START - Container Bill thunk performInputPositionRow after execute code. */
    if (inputPositionRow) {
        if (reducerState.inputUploadedFileList) {
            dispatch(performInputUploadedFileList(null))
        }

        if (reducerState.inputNewPositionRow) {
            dispatch(performInputNewPositionRow(null))
        }

        if (inputPositionRow.isNewRow) {
            dispatch(callPostPositionCreate())
        } else {
            if (inputPositionRow.isDeleteRow) {
                dispatch(callDeletePositionDelete())
            } else {
                dispatch(callPutPositionUpdate())
            }
        }
    }
    /* END - Container Bill thunk performInputPositionRow after execute code. */

}

export const performInputNewExchangeRow = (inputNewExchangeRow: Models.IExchangeOnChangeNewRowData | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk performInputNewExchangeRow before execute code. */
    /* END - Container Bill thunk performInputNewExchangeRow before execute code. */

    dispatch(actionBill.performInputNewExchangeRow(inputNewExchangeRow))

    /* START - Container Bill thunk performInputNewExchangeRow after execute code. */
    if (reducerState.inputModalExchange && reducerState.inputModalExchange.length > 0 && inputNewExchangeRow) {
        dispatch(performInputExchangeRow({
            id: '',
            amount: inputNewExchangeRow.amount,
            inPrice: inputNewExchangeRow.inPrice,
            inDate: inputNewExchangeRow.inDate,
            outPrice: inputNewExchangeRow.outPrice,
            outDate: inputNewExchangeRow.outDate,
            isNewRow: true,
        }))
    }
    /* END - Container Bill thunk performInputNewExchangeRow after execute code. */

}

export const performInputExchangeRow = (inputExchangeRow: Models.IExchangeOnChangeData | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk performInputExchangeRow before execute code. */
    /* END - Container Bill thunk performInputExchangeRow before execute code. */

    dispatch(actionBill.performInputExchangeRow(inputExchangeRow))

    /* START - Container Bill thunk performInputExchangeRow after execute code. */
    if (inputExchangeRow) {
        if (inputExchangeRow.isNewRow) {
            dispatch(callPostExchangeCreate())
        } else {
            dispatch(callPutExchangeUpdate())
        }
    }
    /* END - Container Bill thunk performInputExchangeRow after execute code. */

}

export const performPositionTotalData = (newPositionTotalData: Service.IPositionListResponse | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk performPositionTotalData before execute code. */
    /* END - Container Bill thunk performPositionTotalData before execute code. */

    dispatch(actionBill.performPositionTotalData(newPositionTotalData))

    /* START - Container Bill thunk performPositionTotalData after execute code. */
    /* END - Container Bill thunk performPositionTotalData after execute code. */

}

export const performPositionTotalDataCreate = (newPositionTotalDataCreate: Service.IPositionListResponseItem | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk performPositionTotalDataCreate before execute code. */
    /* END - Container Bill thunk performPositionTotalDataCreate before execute code. */

    dispatch(actionBill.performPositionTotalDataCreate(newPositionTotalDataCreate))

    /* START - Container Bill thunk performPositionTotalDataCreate after execute code. */
    {
        dispatch(performInputPositionRow(null))
    }
    /* END - Container Bill thunk performPositionTotalDataCreate after execute code. */

}

export const performPositionTotalDataUpdate = (newPositionTotalDataUpdate: Service.IPositionListResponseItem | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk performPositionTotalDataUpdate before execute code. */
    /* END - Container Bill thunk performPositionTotalDataUpdate before execute code. */

    dispatch(actionBill.performPositionTotalDataUpdate(newPositionTotalDataUpdate))

    /* START - Container Bill thunk performPositionTotalDataUpdate after execute code. */
    {
        dispatch(performInputPositionRow(null))
    }
    /* END - Container Bill thunk performPositionTotalDataUpdate after execute code. */

}

export const performPositionTotalDataDelete = (newPositionTotalDataDelete: Service.IPositionListResponseItem | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk performPositionTotalDataDelete before execute code. */
    /* END - Container Watch thunk performPositionTotalDataDelete before execute code. */

    dispatch(actionBill.performPositionTotalDataDelete(newPositionTotalDataDelete))

    /* START - Container Watch thunk performPositionTotalDataDelete after execute code. */
    {
        dispatch(performInputPositionRow(null))
    }
    /* END - Container Watch thunk performPositionTotalDataDelete after execute code. */

}

export const performExchangeTotalData = (newExchangeTotalData: Service.IExchangeResponse[] | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk performExchangeTotalData before execute code. */
    /* END - Container Bill thunk performExchangeTotalData before execute code. */

    dispatch(actionBill.performExchangeTotalData(newExchangeTotalData))

    /* START - Container Bill thunk performExchangeTotalData after execute code. */
    /* END - Container Bill thunk performExchangeTotalData after execute code. */

}

export const performExchangeTotalDataReset = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk performExchangeTotalDataReset before execute code. */
    /* END - Container Bill thunk performExchangeTotalDataReset before execute code. */

    dispatch(actionBill.performExchangeTotalDataReset())

    /* START - Container Bill thunk performExchangeTotalDataReset after execute code. */
    /* END - Container Bill thunk performExchangeTotalDataReset after execute code. */

}

export const performExchangeTotalDataCreate = (newExchangeTotalDataCreate: Service.IExchangeResponse | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk performExchangeTotalDataCreate before execute code. */
    if (!reducerState.inputModal) {
        return
    }
    /* END - Container Bill thunk performExchangeTotalDataCreate before execute code. */

    dispatch(actionBill.performExchangeTotalDataCreate(newExchangeTotalDataCreate))

    /* START - Container Bill thunk performExchangeTotalDataCreate after execute code. */
    {
        dispatch(performInputExchangeRow(null))
        dispatch(callGetPositionItem())
    }
    /* END - Container Bill thunk performExchangeTotalDataCreate after execute code. */

}

export const performExchangeTotalDataUpdate = (newExchangeTotalDataUpdate: Service.IExchangeResponse | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk performExchangeTotalDataUpdate before execute code. */
    /* END - Container Bill thunk performExchangeTotalDataUpdate before execute code. */

    dispatch(actionBill.performExchangeTotalDataUpdate(newExchangeTotalDataUpdate))

    /* START - Container Bill thunk performExchangeTotalDataUpdate after execute code. */
    {
        dispatch(performInputExchangeRow(null))
        dispatch(callGetPositionItem())
    }
    /* END - Container Bill thunk performExchangeTotalDataUpdate after execute code. */

}

export const callPostExchangeCreate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk callPostExchangeCreate before execute code. */
    if (!reducerState.inputExchangeRow || !reducerState.inputModalExchange) {
        return
    }
    /* END - Container Bill thunk callPostExchangeCreate before execute code. */

    dispatch(actionBill.callPostExchangeCreate())

    /* START - Container Bill thunk callPostExchangeCreate after execute code. */
    util.call<
        Service.IExchangeRequest,
        Schemes.ICallPostExchangeRequest,
        Schemes.ICallPostExchangeResponse,
        Service.IExchangeResponse
    >({
        dataRequest: {
            amount: reducerState.inputExchangeRow.amount,
            inDate: reducerState.inputExchangeRow.inDate,
            inPrice: reducerState.inputExchangeRow.inPrice,
            outDate: reducerState.inputExchangeRow.outDate,
            outPrice: reducerState.inputExchangeRow.outPrice,
        },
        converterRequest: Converters.ConverteExchangeRequest,
        urlCall: util.urlConfig.exchange.callPostExchange(
            util.getBillId(),
            reducerState.inputModalExchange,
        ),
        converterResponse: Converters.ConverterExchangeResponse,
        onSuccess: (response: Models.IResponseData<Service.IExchangeResponse>) => {
            if (response.data) {
                dispatch(actionBill.callPostExchangeCreateSuccess(response.data))
            } else {
                dispatch(actionBill.callPostExchangeCreateFailure(util.noDataError))
            }

            if (reducerState.inputModal) {
                dispatch(performExchangeTotalDataCreate(response.data))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionBill.callPostExchangeCreateFailure(error))
        },
        onResponseMock: BillMock.callPostExchangeCreateMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Bill thunk callPostExchangeCreate after execute code. */

}

export const callGetExchangeItem = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk callGetExchangeItem before execute code. */
    /* END - Container Bill thunk callGetExchangeItem before execute code. */

    dispatch(actionBill.callGetExchangeItem())

    /* START - Container Bill thunk callGetExchangeItem after execute code. */
    util.call<
        void,
        Schemes.ICallGetExchangeRequest,
        Schemes.ICallGetExchangeResponse,
        Service.IExchangeResponse
    >({
        urlCall: util.urlConfig.exchange.callGetExchange('', '', ''),
        converterResponse: Converters.ConverterExchangeResponse,
        onSuccess: (response: Models.IResponseData<Service.IExchangeResponse>) => {
            if (response.data) {
                dispatch(actionBill.callGetExchangeItemSuccess(response.data))
            } else {
                dispatch(actionBill.callGetExchangeItemFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionBill.callGetExchangeItemFailure(error))
        },
        onResponseMock: BillMock.callGetExchangeItemMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Bill thunk callGetExchangeItem after execute code. */

}

export const callPutExchangeUpdate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk callPutExchangeUpdate before execute code. */
    if (!reducerState.inputExchangeRow || !reducerState.inputModalExchange) {
        return
    }
    /* END - Container Bill thunk callPutExchangeUpdate before execute code. */

    dispatch(actionBill.callPutExchangeUpdate())

    /* START - Container Bill thunk callPutExchangeUpdate after execute code. */
    util.call<
        Service.IExchangeRequest,
        Schemes.ICallPutExchangeRequest,
        Schemes.ICallPutExchangeResponse,
        Service.IExchangeResponse
    >({
        dataRequest: {
            amount: reducerState.inputExchangeRow.amount,
            inDate: reducerState.inputExchangeRow.inDate,
            inPrice: reducerState.inputExchangeRow.inPrice,
            outDate: reducerState.inputExchangeRow.outDate,
            outPrice: reducerState.inputExchangeRow.outPrice,
        },
        converterRequest: Converters.ConverteExchangeRequest,
        urlCall: util.urlConfig.exchange.callPutExchange(
            util.getBillId(),
            reducerState.inputModalExchange,
            reducerState.inputExchangeRow.id,
        ),
        converterResponse: Converters.ConverterExchangeResponse,
        onSuccess: (response: Models.IResponseData<Service.IExchangeResponse>) => {
            if (response.data) {
                dispatch(actionBill.callPutExchangeUpdateSuccess(response.data))
            } else {
                dispatch(actionBill.callPutExchangeUpdateFailure(util.noDataError))
            }

            dispatch(performExchangeTotalDataUpdate(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionBill.callPutExchangeUpdateFailure(error))
        },
        onResponseMock: BillMock.callPutExchangeUpdateMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Bill thunk callPutExchangeUpdate after execute code. */

}

export const callDeleteExchangeDelete = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk callDeleteExchangeDelete before execute code. */
    /* END - Container Bill thunk callDeleteExchangeDelete before execute code. */

    dispatch(actionBill.callDeleteExchangeDelete())

    /* START - Container Bill thunk callDeleteExchangeDelete after execute code. */
    util.call<
        void,
        Schemes.ICallDeleteExchangeRequest,
        Schemes.ICallDeleteExchangeResponse,
        Service.IExchangeResponse
    >({
        urlCall: util.urlConfig.exchange.callDeleteExchange('', '', ''),
        converterResponse: Converters.ConverterExchangeResponse,
        onSuccess: (response: Models.IResponseData<Service.IExchangeResponse>) => {
            if (response.data) {
                dispatch(actionBill.callDeleteExchangeDeleteSuccess(response.data))
            } else {
                dispatch(actionBill.callDeleteExchangeDeleteFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionBill.callDeleteExchangeDeleteFailure(error))
        },
        onResponseMock: BillMock.callDeleteExchangeDeleteMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Bill thunk callDeleteExchangeDelete after execute code. */

}

export const callGetPositionList = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk callGetPositionList before execute code. */
    if (
        (
            reducerState.positionTotalData &&
            reducerState.positionTotalData.data.length < 25
        ) ||
        (
            reducerState.positionTotalData &&
            reducerState.positionTotalData.totalDataCount === reducerState.positionTotalData.data.length
        )
    ) {
        GlobalUtil.logger.log(isDev, 'callGetPositionList full data')
        return
    }
    /* END - Container Bill thunk callGetPositionList before execute code. */

    dispatch(actionBill.callGetPositionList())

    /* START - Container Bill thunk callGetPositionList after execute code. */
    util.call<
        void,
        Schemes.ICallGetPositionListRequest,
        Schemes.ICallGetPositionListResponse,
        Service.IPositionListResponse,
        Service.IPositionListRequestParams,
        Schemes.ICallGetPositionListParams
    >({
        converterParams: Converters.ConverterPositionListParams,
        urlCall: util.urlConfig.position.callGetPositionList(util.getBillId(), {
            page: reducerState.positionList.data
                ? reducerState.positionList.data.page + 1
                : 1,
        }),
        converterResponse: Converters.ConverterPositionListResponse,
        onSuccess: (response: Models.IResponseData<Service.IPositionListResponse>) => {
            if (response.data) {
                dispatch(actionBill.callGetPositionListSuccess(response.data))
            } else {
                dispatch(actionBill.callGetPositionListFailure(util.noDataError))
            }

            dispatch(performPositionTotalData(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionBill.callGetPositionListFailure(error))
        },
        onResponseMock: BillMock.callGetPositionListMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Bill thunk callGetPositionList after execute code. */

}

export const callPostPositionCreate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk callPostPositionCreate before execute code. */
    if (!reducerState.inputPositionRow) {
        return
    }
    /* END - Container Bill thunk callPostPositionCreate before execute code. */

    dispatch(actionBill.callPostPositionCreate())

    /* START - Container Bill thunk callPostPositionCreate after execute code. */
    util.call<
        Service.IPositionRequest,
        Schemes.ICallPostPositionRequest,
        Schemes.ICallPostPositionResponse,
        Service.IPositionListResponseItem
    >({
        dataRequest: {
            ticker: reducerState.inputPositionRow.ticker,
            currency: reducerState.inputPositionRow.currency,
            isShort: reducerState.inputPositionRow.isShort,
            leverage: reducerState.inputPositionRow.leverage,
            comment: reducerState.inputPositionRow.comment,
            commentTitle: reducerState.inputPositionRow.commentTitle,
            date: reducerState.inputPositionRow.date,
            exchangeList: reducerState.inputPositionRow.exchangeList,
            fileList: reducerState.inputPositionRow.fileList,
        },
        converterRequest: Converters.ConvertePositionCreateRequest,
        urlCall: util.urlConfig.position.callPostPosition(util.getBillId()),
        converterResponse: Converters.ConverterPositionItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IPositionListResponseItem>) => {
            if (response.data) {
                dispatch(actionBill.callPostPositionCreateSuccess(response.data))
            } else {
                dispatch(actionBill.callPostPositionCreateFailure(util.noDataError))
            }

            dispatch(performPositionTotalDataCreate(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionBill.callPostPositionCreateFailure(error))
        },
        onResponseMock: BillMock.callPostPositionCreateMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Bill thunk callPostPositionCreate after execute code. */

}

export const callGetPositionItem = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk callGetPositionItem before execute code. */
    if (!reducerState.inputModalExchange) {
        return
    }
    /* END - Container Bill thunk callGetPositionItem before execute code. */

    dispatch(actionBill.callGetPositionItem())

    /* START - Container Bill thunk callGetPositionItem after execute code. */
    util.call<
        void,
        Schemes.ICallGetPositionRequest,
        Schemes.ICallGetPositionResponse,
        Service.IPositionListResponseItem
    >({
        urlCall: util.urlConfig.position.callGetPosition(
            util.getBillId(),
            reducerState.inputModalExchange,
        ),
        converterResponse: Converters.ConverterPositionItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IPositionListResponseItem>) => {
            if (response.data) {
                dispatch(actionBill.callGetPositionItemSuccess(response.data))
            } else {
                dispatch(actionBill.callGetPositionItemFailure(util.noDataError))
            }

            dispatch(performPositionTotalDataUpdate(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionBill.callGetPositionItemFailure(error))
        },
        onResponseMock: BillMock.callGetPositionItemMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Bill thunk callGetPositionItem after execute code. */

}

export const callPutPositionUpdate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk callPutPositionUpdate before execute code. */
    if (!reducerState.inputPositionRow) {
        return
    }
    /* END - Container Bill thunk callPutPositionUpdate before execute code. */

    dispatch(actionBill.callPutPositionUpdate())

    /* START - Container Bill thunk callPutPositionUpdate after execute code. */
    util.call<
        Service.IPositionRequest,
        Schemes.ICallPutPositionRequest,
        Schemes.ICallPutPositionResponse,
        Service.IPositionListResponseItem
    >({
        dataRequest: {
            ticker: reducerState.inputPositionRow.ticker,
            currency: reducerState.inputPositionRow.currency,
            isShort: reducerState.inputPositionRow.isShort,
            leverage: reducerState.inputPositionRow.leverage,
            comment: reducerState.inputPositionRow.comment,
            commentTitle: reducerState.inputPositionRow.commentTitle,
            date: reducerState.inputPositionRow.date,
            exchangeList: reducerState.inputPositionRow.exchangeList,
            fileList: reducerState.inputPositionRow.fileList,
        },
        converterRequest: Converters.ConvertePositionUpdateRequest,
        urlCall: util.urlConfig.position.callPutPosition(util.getBillId(), reducerState.inputPositionRow.id),
        converterResponse: Converters.ConverterPositionItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IPositionListResponseItem>) => {
            if (response.data) {
                dispatch(actionBill.callPutPositionUpdateSuccess(response.data))
            } else {
                dispatch(actionBill.callPutPositionUpdateFailure(util.noDataError))
            }

            dispatch(performPositionTotalDataUpdate(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionBill.callPutPositionUpdateFailure(error))
        },
        onResponseMock: BillMock.callPutPositionUpdateMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Bill thunk callPutPositionUpdate after execute code. */

}

export const callDeletePositionDelete = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk callDeletePositionDelete before execute code. */
    if (!reducerState.inputPositionRow) {
        return
    }
    /* END - Container Bill thunk callDeletePositionDelete before execute code. */

    dispatch(actionBill.callDeletePositionDelete())

    /* START - Container Bill thunk callDeletePositionDelete after execute code. */
    util.call<
        void,
        Schemes.ICallDeletePositionRequest,
        Schemes.ICallDeletePositionResponse,
        Service.IPositionListResponseItem
    >({
        urlCall: util.urlConfig.position.callDeletePosition(
            util.getBillId(),
            reducerState.inputPositionRow.id,
        ),
        converterResponse: Converters.ConverterPositionItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IPositionListResponseItem>) => {
            if (response.data) {
                dispatch(actionBill.callDeletePositionDeleteSuccess(response.data))
            } else {
                dispatch(actionBill.callDeletePositionDeleteFailure(util.noDataError))
            }

            dispatch(performPositionTotalDataDelete(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionBill.callDeletePositionDeleteFailure(error))
        },
        onResponseMock: BillMock.callDeletePositionDeleteMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Bill thunk callDeletePositionDelete after execute code. */

}

export const callGetFile = (fileId: string) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk callGetFile before execute code. */
    /* END - Container Bill thunk callGetFile before execute code. */

    dispatch(actionBill.callGetFile())

    /* START - Container Bill thunk callGetFile after execute code. */
    util.call<
        void,
        Schemes.ICallGetFileRequest,
        Schemes.ICallGetFileResponse,
        any
    >({
        urlCall: util.urlConfig.file.callGetFile(fileId),
        converterResponse: Converters.ConverterFileResponse,
        onSuccess: (response: Models.IResponseData<any>) => {
            if (response.data) {
                if (response.request && response.request.responseURL) {
                    util.downloadFileByLink(response.request.responseURL)
                }

                dispatch(actionBill.callGetFileSuccess(response.data))
            } else {
                dispatch(actionBill.callGetFileFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionBill.callGetFileFailure(error))
        },
        onResponseMock: FileMock.callGetFileMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Bill thunk callGetFile after execute code. */

}

export const callPostFileUpload = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk callPostFileUpload before execute code. */
    /* END - Container Bill thunk callPostFileUpload before execute code. */

    dispatch(actionBill.callPostFileUpload())

    /* START - Container Bill thunk callPostFileUpload after execute code. */
    util.call<
        Service.IFileRequest,
        Schemes.ICallPostFileRequest,
        Schemes.ICallPostFileResponse,
        Service.IFileInfoResponse
    >({
        // dataRequest: {
        //     file: file,
        // },
        converterRequest: Converters.ConverterFileRequest,
        urlCall: util.urlConfig.file.callPostFile(),
        converterResponse: Converters.ConverterFileItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IFileInfoResponse>) => {
            if (response.data) {
                dispatch(actionBill.callPostFileUploadSuccess(response.data))
            } else {
                dispatch(actionBill.callPostFileUploadFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionBill.callPostFileUploadFailure(error))
        },
        onResponseMock: FileMock.callPostFileUploadMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Bill thunk callPostFileUpload after execute code. */

}

export const callPostFileListUpload = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk callPostFileListUpload before execute code. */
    if (!reducerState.inputFileListForUpload || !reducerState.inputFileListForUpload.fileList) {
        return
    }
    /* END - Container Bill thunk callPostFileListUpload before execute code. */

    dispatch(actionBill.callPostFileListUpload())

    /* START - Container Bill thunk callPostFileListUpload after execute code. */
    const promiseCallList: Promise< Models.IUploadedFile>[] = reducerState.inputFileListForUpload.fileList.map((value: File) => {
        return new Promise((resolve: (value: Models.IUploadedFile) => void) => {
            util.call<
                Service.IFileRequest,
                Schemes.ICallPostFileRequest,
                Schemes.ICallPostFileResponse,
                Service.IFileInfoResponse
            >({
                dataRequest: { file: value },
                converterRequest: Converters.ConverterFileRequest,
                urlCall: util.urlConfig.file.callPostFile(),
                converterResponse: Converters.ConverterFileItemResponse,
                onSuccess: (response: Models.IResponseData<Service.IFileInfoResponse>) => {
                    if (response.data) {
                        resolve({
                            fileInfo: response.data,
                            error: null,
                        })
                    } else {
                        resolve({
                            fileInfo: defaultValues.FileItem,
                            error: util.noDataError,
                        })
                    }
                },
                onError: (error: Service.IError) => {
                    resolve({
                        fileInfo: defaultValues.FileItem,
                        error: error,
                    })
                },
                onResponseMock: FileMock.callPostFileUploadMock,
                isMockEnabled: isMockEnabled,
            })
        })
    })

    Promise
        .all(promiseCallList)
        .then((fileInfoList: Models.IUploadedFile[]) => {
            if (fileInfoList.every((item: Models.IUploadedFile) => item.error)) {
                dispatch(actionBill.callPostFileListUploadFailure(util.noDataError))
                return
            }

            const result: Models.IUploadedFileListData = {
                rowId: reducerState.inputFileListForUpload
                    ? reducerState.inputFileListForUpload.rowId
                    : '',
                fileList: fileInfoList,
            }

            dispatch(actionBill.callPostFileListUploadSuccess(result))
            dispatch(performInputUploadedFileList(result))
        })
        .finally(() => {
            dispatch(performInputFileListForUpload(null))
        })
    /* END - Container Bill thunk callPostFileListUpload after execute code. */

}

export const callGetFileInfo = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk callGetFileInfo before execute code. */
    /* END - Container Bill thunk callGetFileInfo before execute code. */

    dispatch(actionBill.callGetFileInfo())

    /* START - Container Bill thunk callGetFileInfo after execute code. */
    util.call<
        void,
        Schemes.ICallGetFileInfoRequest,
        Schemes.ICallGetFileInfoResponse,
        Service.IFileInfoResponse
    >({
        urlCall: util.urlConfig.file.callGetFileInfo(''),
        converterResponse: Converters.ConverterFileItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IFileInfoResponse>) => {
            if (response.data) {
                dispatch(actionBill.callGetFileInfoSuccess(response.data))
            } else {
                dispatch(actionBill.callGetFileInfoFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionBill.callGetFileInfoFailure(error))
        },
        onResponseMock: FileMock.callGetFileInfoMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Bill thunk callGetFileInfo after execute code. */

}

export const callPutFileUpdate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk callPutFileUpdate before execute code. */
    /* END - Container Bill thunk callPutFileUpdate before execute code. */

    dispatch(actionBill.callPutFileUpdate())

    /* START - Container Bill thunk callPutFileUpdate after execute code. */
    util.call<
        Service.IFileUpdateRequest,
        Schemes.ICallPutFileRequest,
        Schemes.ICallPutFileResponse,
        Service.IFileInfoResponse
    >({
        urlCall: util.urlConfig.file.callPutFile(''),
        converterResponse: Converters.ConverterFileItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IFileInfoResponse>) => {
            if (response.data) {
                dispatch(actionBill.callPutFileUpdateSuccess(response.data))
            } else {
                dispatch(actionBill.callPutFileUpdateFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionBill.callPutFileUpdateFailure(error))
        },
        onResponseMock: FileMock.callPutFileUpdateMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Bill thunk callPutFileUpdate after execute code. */

}

export const callDeleteFileDelete = (rowId: string, fileId: string) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk callDeleteFileDelete before execute code. */
    /* END - Container Bill thunk callDeleteFileDelete before execute code. */

    dispatch(actionBill.callDeleteFileDelete())

    /* START - Container Bill thunk callDeleteFileDelete after execute code. */
    util.call<
        void,
        Schemes.ICallDeleteFileRequest,
        Schemes.ICallDeleteFileResponse,
        Service.IFileInfoResponse
    >({
        urlCall: util.urlConfig.file.callDeleteFile(fileId),
        converterResponse: Converters.ConverterFileItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IFileInfoResponse>) => {
            if (response.data) {
                dispatch(actionBill.callDeleteFileDeleteSuccess(response.data))

                if (reducerState.positionTotalData) {
                    const updateRow: Models.IPositionTotalDataItem | undefined = reducerState.positionTotalData.data.find((value: Models.IPositionTotalDataItem) => {
                        return value.id === rowId
                    })

                    if (updateRow && response.data.id) {
                        dispatch(performInputPositionRow({
                            id: updateRow.id,
                            ticker: updateRow.ticker,
                            currency: updateRow.currency,
                            isShort: updateRow.isShort,
                            leverage: updateRow.leverage,
                            comment: updateRow.comment,
                            commentTitle: updateRow.commentTitle,
                            date: updateRow.date,
                            exchangeList: updateRow.exchangeList ? updateRow.exchangeList : [],
                            fileList: util.deleteFileList(updateRow.fileInfoList, response.data),
                            isNewRow: false,
                        }))
                    }
                }
            } else {
                dispatch(actionBill.callDeleteFileDeleteFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionBill.callDeleteFileDeleteFailure(error))
        },
        onResponseMock: FileMock.callDeleteFileDeleteMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Bill thunk callDeleteFileDelete after execute code. */

}

export const performInputModalExchange = (id: string| null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputModalExchange before execute code. */
    /* END - Container Main thunk performInputModalExchange before execute code. */

    dispatch(actionBill.performInputModalExchange(id))

    /* START - Container Main thunk performInputModalExchange after execute code. */
    if (id === null) {
        dispatch(performExchangeTotalDataReset())
    } else {
        dispatch(performInputModalOn())
    }
    /* END - Container Main thunk performInputModalExchange after execute code. */

}

export const performInputModalOn = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputModalOn before execute code. */
    /* END - Container Main thunk performInputModalOn before execute code. */

    dispatch(actionBill.performInputModalOn())

    /* START - Container Main thunk performInputModalOn after execute code. */
    /* END - Container Main thunk performInputModalOn after execute code. */

}

export const performInputModalOff = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputModalOff before execute code. */
    /* END - Container Main thunk performInputModalOff before execute code. */

    dispatch(actionBill.performInputModalOff())

    /* START - Container Main thunk performInputModalOff after execute code. */
    dispatch(performExchangeTotalDataReset())
    /* END - Container Main thunk performInputModalOff after execute code. */

}

export const performInputEmptyExchangeList = (inputEmptyExchangeList: Models.IExchangeTotalDataItem[] | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputEmptyExchangeList before execute code. */
    /* END - Container Main thunk performInputEmptyExchangeList before execute code. */

    dispatch(actionBill.performInputEmptyExchangeList(inputEmptyExchangeList))

    /* START - Container Main thunk performInputEmptyExchangeList after execute code. */
    /* END - Container Main thunk performInputEmptyExchangeList after execute code. */

}

export const performContainerInit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk performContainerInit before execute code. */
    /* END - Container Bill thunk performContainerInit before execute code. */

    dispatch(actionBill.performContainerInit())

    /* START - Container Bill thunk performContainerInit after execute code. */
    {
        dispatch(callGetPositionList())
    }
    /* END - Container Bill thunk performContainerInit after execute code. */

}
