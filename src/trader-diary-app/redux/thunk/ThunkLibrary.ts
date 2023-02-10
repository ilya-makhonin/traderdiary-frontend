/**
 * Thunk of Library container.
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
import { State } from 'trader-diary-app'
import { Schemes } from 'trader-diary-schemes'

import { defaultValues } from '../../common/DefaultValues'

import * as Converters from '../../modules/Converters'

import * as actionLibrary from '../action/ActionLibrary'

import * as util from '../../common/Util'

import * as LibraryMock from '../../mock/MockLibrary'

const isDev: boolean = Config.getIsDevelopmentMode()
const isMockEnabled: boolean = Config.getIsMockEnabled().isEnabledLibraryMock

export const getInstanceReducerState = (state: State.IRootState): State.ILibraryState => {
    return state.reducerLibrary
}

export const performInputLibraryRow = (inputLibraryRow: Models.ILibraryOnChangeData | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Library thunk performInputLibraryRow before execute code. */
    /* END - Container Library thunk performInputLibraryRow before execute code. */

    dispatch(actionLibrary.performInputLibraryRow(inputLibraryRow))

    /* START - Container Library thunk performInputLibraryRow after execute code. */
    if (!inputLibraryRow) {
        return
    }

    if (inputLibraryRow.isNewRow) {
        dispatch(callPostBookCreate())
    } else if (inputLibraryRow.isDeleteRow) {
        dispatch(callDeleteBookDelete())
    } else {
        dispatch(callPutBookUpdate())
    }
    /* END - Container Library thunk performInputLibraryRow after execute code. */

}

export const performLibraryTotalData = (newLibraryTotalData: Service.ILibraryListResponse | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk performLibraryTotalData before execute code. */
    /* END - Container Note thunk performLibraryTotalData before execute code. */

    dispatch(actionLibrary.performLibraryTotalData(newLibraryTotalData))

    /* START - Container Note thunk performLibraryTotalData after execute code. */
    /* END - Container Note thunk performLibraryTotalData after execute code. */

}

export const performLibraryTotalDataReset = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk performLibraryTotalDataReset before execute code. */
    /* END - Container Note thunk performLibraryTotalDataReset before execute code. */

    dispatch(actionLibrary.performLibraryTotalDataReset())

    /* START - Container Note thunk performLibraryTotalDataReset after execute code. */
    /* END - Container Note thunk performLibraryTotalDataReset after execute code. */

}

export const performLibraryTotalDataCreate = (newLibraryTotalDataCreate: Service.ILibraryListResponseItem | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk performLibraryTotalDataCreate before execute code. */
    /* END - Container Note thunk performLibraryTotalDataCreate before execute code. */

    dispatch(actionLibrary.performLibraryTotalDataCreate(newLibraryTotalDataCreate))

    /* START - Container Note thunk performLibraryTotalDataCreate after execute code. */
    {
        dispatch(performInputLibraryRow(null))
    }
    /* END - Container Note thunk performLibraryTotalDataCreate after execute code. */

}

export const performLibraryTotalDataUpdate = (newLibraryTotalDataUpdate: Service.ILibraryListResponseItem | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk performLibraryTotalDataUpdate before execute code. */
    /* END - Container Note thunk performLibraryTotalDataUpdate before execute code. */

    dispatch(actionLibrary.performLibraryTotalDataUpdate(newLibraryTotalDataUpdate))

    /* START - Container Note thunk performLibraryTotalDataUpdate after execute code. */
    {
        dispatch(performInputLibraryRow(null))
    }
    /* END - Container Note thunk performLibraryTotalDataUpdate after execute code. */

}

export const performLibraryTotalDataDelete = (newLibraryTotalDataUpdate: Service.ILibraryListResponseItem | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk performLibraryTotalDataDelete before execute code. */
    /* END - Container Note thunk performLibraryTotalDataDelete before execute code. */

    dispatch(actionLibrary.performLibraryTotalDataDelete(newLibraryTotalDataUpdate))

    /* START - Container Note thunk performLibraryTotalDataDelete after execute code. */
    {
        dispatch(performInputLibraryRow(null))
    }
    /* END - Container Note thunk performLibraryTotalDataDelete after execute code. */

}

export const callGetLibraryList = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Library thunk callGetLibraryList before execute code. */
    if (
        (
            reducerState.libraryList.data &&
            reducerState.libraryList.data.data.length < 25
        ) ||
        (
            reducerState.libraryList.data &&
            reducerState.libraryList.data.totalDataCount === reducerState.libraryList.data.data.length
        )
    ) {
        GlobalUtil.logger.log(isDev, 'callGetLibraryList full data')
        return
    }
    /* END - Container Library thunk callGetLibraryList before execute code. */

    dispatch(actionLibrary.callGetLibraryList())

    /* START - Container Library thunk callGetLibraryList after execute code. */
    util.call<
        void,
        Schemes.ICallGetBookListRequest,
        Schemes.ICallGetBookListResponse,
        Service.ILibraryListResponse,
        Service.ILibraryRequestParams,
        Schemes.ICallGetBookListParams
    >({
        converterParams: Converters.ConverterLibraryListParams,
        urlCall: util.urlConfig.book.callGetBookList({
            page: reducerState.libraryList.data
                ? reducerState.libraryList.data.page + 1
                : 1,
        }),
        converterResponse: Converters.ConverterLibraryListResponse,
        onSuccess: (response: Models.IResponseData<Service.ILibraryListResponse>) => {
            if (response.data) {
                dispatch(actionLibrary.callGetLibraryListSuccess(response.data))
            } else {
                dispatch(actionLibrary.callGetLibraryListFailure(util.noDataError))
            }

            dispatch(performLibraryTotalData(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionLibrary.callGetLibraryListFailure(error))
        },
        onResponseMock: LibraryMock.callGetLibraryListMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Library thunk callGetLibraryList after execute code. */

}

export const callPostBookCreate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Library thunk callPostBookCreate before execute code. */
    if (!reducerState.inputLibraryRow) {
        return
    }
    /* END - Container Library thunk callPostBookCreate before execute code. */

    dispatch(actionLibrary.callPostBookCreate())

    /* START - Container Library thunk callPostBookCreate after execute code. */
    util.call<
        Service.ILibraryRequest,
        Schemes.ICallPostBookRequest,
        Schemes.ICallPostBookResponse,
        Service.ILibraryListResponseItem
    >({
        dataRequest: {
            author: reducerState.inputLibraryRow.author,
            title: reducerState.inputLibraryRow.title,
            isRead: reducerState.inputLibraryRow.isRead,
        },
        converterRequest: Converters.ConverteLibraryCreateRequest,
        urlCall: util.urlConfig.book.callPostBook(),
        converterResponse: Converters.ConverterLibraryItemResponse,
        onSuccess: (response: Models.IResponseData<Service.ILibraryListResponseItem>) => {
            if (response.data) {
                dispatch(actionLibrary.callPostBookCreateSuccess(response.data))
            } else {
                dispatch(actionLibrary.callPostBookCreateFailure(util.noDataError))
            }

            dispatch(performLibraryTotalDataCreate(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionLibrary.callPostBookCreateFailure(error))
        },
        onResponseMock: LibraryMock.callPostBookCreateMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Library thunk callPostBookCreate after execute code. */

}

export const callGetBookItem = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Library thunk callGetBookItem before execute code. */
    /* END - Container Library thunk callGetBookItem before execute code. */

    dispatch(actionLibrary.callGetBookItem())

    /* START - Container Library thunk callGetBookItem after execute code. */
    util.call<
        void,
        Schemes.ICallGetBookRequest,
        Schemes.ICallGetBookResponse,
        Service.ILibraryListResponseItem
    >({
        urlCall: util.urlConfig.book.callGetBook(''),
        converterResponse: Converters.ConverterLibraryItemResponse,
        onSuccess: (response: Models.IResponseData<Service.ILibraryListResponseItem>) => {
            if (response.data) {
                dispatch(actionLibrary.callGetBookItemSuccess(response.data))
            } else {
                dispatch(actionLibrary.callGetBookItemFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionLibrary.callGetBookItemFailure(error))
        },
        onResponseMock: LibraryMock.callGetBookItemMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Library thunk callGetBookItem after execute code. */

}

export const callPutBookUpdate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Library thunk callPutBookUpdate before execute code. */
    if (!reducerState.inputLibraryRow) {
        return
    }
    /* END - Container Library thunk callPutBookUpdate before execute code. */

    dispatch(actionLibrary.callPutBookUpdate())

    /* START - Container Library thunk callPutBookUpdate after execute code. */
    util.call<
        Service.ILibraryRequest,
        Schemes.ICallPutBookRequest,
        Schemes.ICallPutBookResponse,
        Service.ILibraryListResponseItem
    >({
        dataRequest: {
            author: reducerState.inputLibraryRow.author,
            title: reducerState.inputLibraryRow.title,
            isRead: reducerState.inputLibraryRow.isRead,
        },
        converterRequest: Converters.ConverteLibraryCreateRequest,
        urlCall: util.urlConfig.book.callPutBook(reducerState.inputLibraryRow.id),
        converterResponse: Converters.ConverterLibraryItemResponse,
        onSuccess: (response: Models.IResponseData<Service.ILibraryListResponseItem>) => {
            if (response.data) {
                dispatch(actionLibrary.callPutBookUpdateSuccess(response.data))
            } else {
                dispatch(actionLibrary.callPutBookUpdateFailure(util.noDataError))
            }

            dispatch(performLibraryTotalDataUpdate(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionLibrary.callPutBookUpdateFailure(error))
        },
        onResponseMock: LibraryMock.callPutBookUpdateMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Library thunk callPutBookUpdate after execute code. */

}

export const callDeleteBookDelete = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Library thunk callDeleteBookDelete before execute code. */
    if (!reducerState.inputLibraryRow) {
        return
    }
    /* END - Container Library thunk callDeleteBookDelete before execute code. */

    dispatch(actionLibrary.callDeleteBookDelete())

    /* START - Container Library thunk callDeleteBookDelete after execute code. */
    util.call<
        void,
        Schemes.ICallDeleteBookRequest,
        Schemes.ICallDeleteBookResponse,
        Service.ILibraryListResponseItem
    >({
        urlCall: util.urlConfig.book.callDeleteBook(reducerState.inputLibraryRow.id),
        converterResponse: Converters.ConverterLibraryItemResponse,
        onSuccess: (response: Models.IResponseData<Service.ILibraryListResponseItem>) => {
            if (response.data) {
                dispatch(actionLibrary.callDeleteBookDeleteSuccess(response.data))
            } else {
                dispatch(actionLibrary.callDeleteBookDeleteFailure(util.noDataError))
            }

            dispatch(performLibraryTotalDataDelete(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionLibrary.callDeleteBookDeleteFailure(error))
        },
        onResponseMock: LibraryMock.callDeleteBookDeleteMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Library thunk callDeleteBookDelete after execute code. */

}

export const callPutBookMarkRead = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Library thunk callPutBookMarkRead before execute code. */
    /* END - Container Library thunk callPutBookMarkRead before execute code. */

    dispatch(actionLibrary.callPutBookMarkRead())

    /* START - Container Library thunk callPutBookMarkRead after execute code. */
    util.call<
        void,
        Schemes.ICallPutBookReadRequest,
        Schemes.ICallPutBookReadResponse,
        Service.IDetail
    >({
        urlCall: util.urlConfig.book.callPutBookRead(''),
        converterResponse: Converters.ConverterLibraryDetailResponse,
        onSuccess: (response: Models.IResponseData<Service.IDetail>) => {
            if (response.data) {
                dispatch(actionLibrary.callPutBookMarkReadSuccess(response.data))
            } else {
                dispatch(actionLibrary.callPutBookMarkReadFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionLibrary.callPutBookMarkReadFailure(error))
        },
        onResponseMock: LibraryMock.callPutBookMarkReadMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Library thunk callPutBookMarkRead after execute code. */

}

export const performContainerInit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Library thunk performContainerInit before execute code. */
    /* END - Container Library thunk performContainerInit before execute code. */

    dispatch(actionLibrary.performContainerInit())

    /* START - Container Library thunk performContainerInit after execute code. */
    {
        dispatch(callGetLibraryList())
    }
    /* END - Container Library thunk performContainerInit after execute code. */

}
