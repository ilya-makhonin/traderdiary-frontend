/**
 * Thunk of BillArchive container.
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

import * as actionBillArchive from '../action/ActionBillArchive'

import * as util from '../../common/Util'

import * as BillArchiveMock from '../../mock/MockBillArchive'

const isDev: boolean = Config.getIsDevelopmentMode()
const isMockEnabled: boolean = Config.getIsMockEnabled().isEnabledBillArchiveMock

export const getInstanceReducerState = (state: State.IRootState): State.IBillArchiveState => {
    return state.reducerBillArchive
}

export const performInputArchiveBillId = (inputArchiveBillId: string | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputArchiveBillId before execute code. */
    /* END - Container Main thunk performInputArchiveBillId before execute code. */

    dispatch(actionBillArchive.performInputArchiveBillId(inputArchiveBillId))

    /* START - Container Main thunk performInputArchiveBillId after execute code. */
    dispatch(callGetArchiveItem())
    /* END - Container Main thunk performInputArchiveBillId after execute code. */

}

export const performInputModalDeleteBillOn = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputModalDeleteBillOn before execute code. */
    /* END - Container Main thunk performInputModalDeleteBillOn before execute code. */

    dispatch(actionBillArchive.performInputModalDeleteBillOn())

    /* START - Container Main thunk performInputModalDeleteBillOn after execute code. */
    /* END - Container Main thunk performInputModalDeleteBillOn after execute code. */

}

export const performInputModalDeleteBillOff = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputModalDeleteBillOff before execute code. */
    /* END - Container Main thunk performInputModalDeleteBillOff before execute code. */

    dispatch(actionBillArchive.performInputModalDeleteBillOff())

    /* START - Container Main thunk performInputModalDeleteBillOff after execute code. */
    /* END - Container Main thunk performInputModalDeleteBillOff after execute code. */

}

export const callGetArchiveList = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk callGetArchiveList before execute code. */
    /* END - Container Bill thunk callGetArchiveList before execute code. */

    dispatch(actionBillArchive.callGetArchiveList())

    /* START - Container Bill thunk callGetArchiveList after execute code. */
    util.call<
        void,
        Schemes.ICallGetArchiveListRequest,
        Schemes.ICallGetArchiveListResponse,
        Service.IArchiveListResponse,
        Service.IArchiveListRequestParams,
        Schemes.ICallGetArchiveListParams
    >({
        converterParams: Converters.ConverterArchiveListParams,
        urlCall: util.urlConfig.archive.callGetArchiveList({
            page: reducerState.archiveList.data
                ? reducerState.archiveList.data.page + 1
                : 1,
        }),
        converterResponse: Converters.ConverterArchiveListResponse,
        onSuccess: (response: Models.IResponseData<Service.IArchiveListResponse>) => {
            if (response.data) {
                dispatch(actionBillArchive.callGetArchiveListSuccess(response.data))
            } else {
                dispatch(actionBillArchive.callGetArchiveListFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionBillArchive.callGetArchiveListFailure(error))
        },
        onResponseMock: BillArchiveMock.callGetArchiveListMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Bill thunk callGetArchiveList after execute code. */

}

export const callPostArchiveCreate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk callPostArchiveCreate before execute code. */
    if (!reducerState.inputArchiveBill) {
        return
    }
    /* END - Container Bill thunk callPostArchiveCreate before execute code. */

    dispatch(actionBillArchive.callPostArchiveCreate())

    /* START - Container Bill thunk callPostArchiveCreate after execute code. */
    util.call<
        Service.IArchiveRequest,
        Schemes.ICallPostArchiveRequest,
        Schemes.ICallPostArchiveResponse,
        Service.IArchiveResponse
    >({
        dataRequest: {
            title: reducerState.inputArchiveBill.data.title,
            startDate: reducerState.inputArchiveBill.data.startDate,
            endDate: reducerState.inputArchiveBill.data.endDate,
        },
        converterRequest: Converters.ConverteArchiveCreateRequest,
        urlCall: util.urlConfig.archive.callPostArchive(reducerState.inputArchiveBill.id),
        converterResponse: Converters.ConverterArchiveResponse,
        onSuccess: (response: Models.IResponseData<Service.IArchiveResponse>) => {
            if (response.data) {
                dispatch(actionBillArchive.callPostArchiveCreateSuccess(response.data))
            } else {
                dispatch(actionBillArchive.callPostArchiveCreateFailure(util.noDataError))
            }

            dispatch(performInputArchiveBill(null))
        },
        onError: (error: Service.IError) => {
            dispatch(actionBillArchive.callPostArchiveCreateFailure(error))
        },
        onResponseMock: BillArchiveMock.callPostArchiveCreateMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Bill thunk callPostArchiveCreate after execute code. */

}

export const callGetArchiveItem = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk callGetArchiveItem before execute code. */
    if (!reducerState.inputArchiveBillId) {
        return
    }
    /* END - Container Bill thunk callGetArchiveItem before execute code. */

    dispatch(actionBillArchive.callGetArchiveItem())

    /* START - Container Bill thunk callGetArchiveItem after execute code. */
    util.call<
        void,
        Schemes.ICallGetArchiveRequest,
        Schemes.ICallGetArchiveResponse,
        Service.IArchiveResponse
    >({
        urlCall: util.urlConfig.archive.callGetArchive(reducerState.inputArchiveBillId),
        converterResponse: Converters.ConverterArchiveResponse,
        onSuccess: (response: Models.IResponseData<Service.IArchiveResponse>) => {
            if (response.data) {
                dispatch(actionBillArchive.callGetArchiveItemSuccess(response.data))
            } else {
                dispatch(actionBillArchive.callGetArchiveItemFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionBillArchive.callGetArchiveItemFailure(error))
        },
        onResponseMock: BillArchiveMock.callGetArchiveItemMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Bill thunk callGetArchiveItem after execute code. */

}

export const callDeleteArchiveDelete = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk callDeleteArchiveDelete before execute code. */
    /* END - Container Bill thunk callDeleteArchiveDelete before execute code. */

    dispatch(actionBillArchive.callDeleteArchiveDelete())

    /* START - Container Bill thunk callDeleteArchiveDelete after execute code. */
    util.call<
        void,
        Schemes.ICallDeleteArchiveRequest,
        Schemes.ICallDeleteArchiveResponse,
        Service.IArchiveResponse
    >({
        urlCall: util.urlConfig.archive.callDeleteArchive(''),
        converterResponse: Converters.ConverterArchiveResponse,
        onSuccess: (response: Models.IResponseData<Service.IArchiveResponse>) => {
            if (response.data) {
                dispatch(actionBillArchive.callDeleteArchiveDeleteSuccess(response.data))
            } else {
                dispatch(actionBillArchive.callDeleteArchiveDeleteFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionBillArchive.callDeleteArchiveDeleteFailure(error))
        },
        onResponseMock: BillArchiveMock.callDeleteArchiveDeleteMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Bill thunk callDeleteArchiveDelete after execute code. */

}

export const performInputModalExchange = (inputModalExchange: Service.IArchiveExchangeResponseItem[] | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk performInputModalExchange before execute code. */
    /* END - Container Bill thunk performInputModalExchange before execute code. */

    dispatch(actionBillArchive.performInputModalExchange(inputModalExchange))

    /* START - Container Bill thunk performInputModalExchange after execute code. */
    /* END - Container Bill thunk performInputModalExchange after execute code. */

}

export const performInputArchiveBill = (inputArchiveBill: Models.IArchiveRequestData | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk performInputArchiveBill before execute code. */
    /* END - Container Bill thunk performInputArchiveBill before execute code. */

    dispatch(actionBillArchive.performInputArchiveBill(inputArchiveBill))

    /* START - Container Bill thunk performInputArchiveBill after execute code. */
    dispatch(callPostArchiveCreate())
    /* END - Container Bill thunk performInputArchiveBill after execute code. */

}

export const performContainerInit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container BillArchive thunk performContainerInit before execute code. */
    /* END - Container BillArchive thunk performContainerInit before execute code. */

    dispatch(actionBillArchive.performContainerInit())

    /* START - Container BillArchive thunk performContainerInit after execute code. */
    {
        dispatch(callGetArchiveList())
    }
    /* END - Container BillArchive thunk performContainerInit after execute code. */

}
