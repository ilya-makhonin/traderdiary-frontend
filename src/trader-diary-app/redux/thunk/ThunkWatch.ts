/**
 * Thunk of Watch container.
 *
 * @author Makhonin I.V.
 */

import {
    Config,
    GlobalUtil,
} from 'trader-diary-app'

import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'
import { Schemes } from 'trader-diary-schemes'
import { State } from 'trader-diary-app'

import { defaultValues } from '../../common/DefaultValues'

import * as Converters from '../../modules/Converters'

import * as actionWatch from '../action/ActionWatch'

import * as util from '../../common/Util'

import * as WatchMock from '../../mock/MockWatch'
import * as FileMock from '../../mock/MockFile'

const isDev: boolean = Config.getIsDevelopmentMode()
const isMockEnabled: boolean = Config.getIsMockEnabled().isEnabledWatchMock

export const getInstanceReducerState = (state: State.IRootState): State.IWatchState => {
    return state.reducerWatch
}

export const performInputNewWatchRow = (inputNewWatchRow: Models.IWatchOnChangeNewRowData | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk performInputNewWatchRow before execute code. */
    /* END - Container Watch thunk performInputNewWatchRow before execute code. */

    dispatch(actionWatch.performInputNewWatchRow(inputNewWatchRow))

    /* START - Container Watch thunk performInputNewWatchRow after execute code. */
    if (inputNewWatchRow) {
        if (inputNewWatchRow.fileList.length > 0) {
            dispatch(performInputFileListForUpload({
                rowId: '',
                fileList: inputNewWatchRow.fileList,
            }))
            return
        }

        dispatch(performInputWatchRow({
            id: '',
            tiker: inputNewWatchRow.tiker,
            commentTitle: inputNewWatchRow.commentTitle,
            comment: inputNewWatchRow.comment,
            fileList: [],
            isNewRow: true,
            isDeleteRow: false,
        }))
    }
    /* END - Container Watch thunk performInputNewWatchRow after execute code. */

}

export const performInputFileListForUpload = (inputFileListForUpload: Models.IFileListForUpload | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk performInputFileListForUpload before execute code. */
    /* END - Container Watch thunk performInputFileListForUpload before execute code. */

    dispatch(actionWatch.performInputFileListForUpload(inputFileListForUpload))

    /* START - Container Watch thunk performInputFileListForUpload after execute code. */
    {
        dispatch(callPostFileListUpload())
    }
    /* END - Container Watch thunk performInputFileListForUpload after execute code. */

}

export const performInputUploadedFileList = (inputUploadedFileList: Models.IUploadedFileListData | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk performInputUploadedFileList before execute code. */
    /* END - Container Watch thunk performInputUploadedFileList before execute code. */

    dispatch(actionWatch.performInputUploadedFileList(inputUploadedFileList))

    /* START - Container Watch thunk performInputUploadedFileList after execute code. */
    if (inputUploadedFileList) {
        const data: Models.IUploadedFileListData = inputUploadedFileList

        if (inputUploadedFileList.rowId && reducerState.watchTotalData) {
            const updateRow: Models.IWatchTotalDataItem | undefined = reducerState.watchTotalData.data.find((value: Models.IWatchTotalDataItem) => {
                return value.id === data.rowId
            })

            if (updateRow && data.fileList) {
                dispatch(performInputWatchRow({
                    id: updateRow.id,
                    tiker: updateRow.tiker,
                    commentTitle: updateRow.commentTitle,
                    comment: updateRow.comment,
                    fileList: util.concateFileList(updateRow.fileInfoList, data.fileList),
                    isNewRow: false,
                    isDeleteRow: false,
                }))
            }
        }  else if (reducerState.inputNewWatchRow) {
            dispatch(performInputWatchRow({
                id: '',
                tiker: reducerState.inputNewWatchRow.tiker,
                commentTitle: reducerState.inputNewWatchRow.commentTitle,
                comment: reducerState.inputNewWatchRow.comment,
                fileList: util.convertFileList(data.fileList),
                isNewRow: true,
                isDeleteRow: false,
            }))
        }
    }
    /* END - Container Watch thunk performInputUploadedFileList after execute code. */

}

export const performInputWatchRow = (inputWatchRow: Models.IWatchOnChangeData | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk performInputWatchRow before execute code. */
    /* END - Container Watch thunk performInputWatchRow before execute code. */

    dispatch(actionWatch.performInputWatchRow(inputWatchRow))

    /* START - Container Watch thunk performInputWatchRow after execute code. */
    if (inputWatchRow) {
        if (reducerState.inputUploadedFileList) {
            dispatch(performInputUploadedFileList(null))
        }

        if (reducerState.inputNewWatchRow) {
            dispatch(performInputNewWatchRow(null))
        }

        if (inputWatchRow.isNewRow) {
            dispatch(callPostWatchCreate())
        } else if (inputWatchRow.isDeleteRow) {
            dispatch(callDeleteWatchDelete())
        } else {
            dispatch(callPutWatchUpdate())
        }
    }
    /* END - Container Watch thunk performInputWatchRow after execute code. */

}

export const performWatchTotalData = (newWatchTotalData: Service.IWatchListResponse | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk performWatchTotalData before execute code. */
    /* END - Container Watch thunk performWatchTotalData before execute code. */

    dispatch(actionWatch.performWatchTotalData(newWatchTotalData))

    /* START - Container Watch thunk performWatchTotalData after execute code. */
    /* END - Container Watch thunk performWatchTotalData after execute code. */

}

export const performWatchTotalDataCreate = (newWatchTotalDataCreate: Service.IWatchListResponseItem | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk performWatchTotalDataCreate before execute code. */
    /* END - Container Watch thunk performWatchTotalDataCreate before execute code. */

    dispatch(actionWatch.performWatchTotalDataCreate(newWatchTotalDataCreate))

    /* START - Container Watch thunk performWatchTotalDataCreate after execute code. */
    {
        dispatch(performInputWatchRow(null))
    }
    /* END - Container Watch thunk performWatchTotalDataCreate after execute code. */

}

export const performWatchTotalDataUpdate = (newWatchTotalDataUpdate: Service.IWatchListResponseItem | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk performWatchTotalDataUpdate before execute code. */
    /* END - Container Watch thunk performWatchTotalDataUpdate before execute code. */

    dispatch(actionWatch.performWatchTotalDataUpdate(newWatchTotalDataUpdate))

    /* START - Container Watch thunk performWatchTotalDataUpdate after execute code. */
    {
        dispatch(performInputWatchRow(null))
    }
    /* END - Container Watch thunk performWatchTotalDataUpdate after execute code. */

}

export const performWatchTotalDataDelete = (newWatchTotalDataDelete: Service.IWatchListResponseItem | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk performWatchTotalDataDelete before execute code. */
    /* END - Container Watch thunk performWatchTotalDataDelete before execute code. */

    dispatch(actionWatch.performWatchTotalDataDelete(newWatchTotalDataDelete))

    /* START - Container Watch thunk performWatchTotalDataDelete after execute code. */
    {
        dispatch(performInputWatchRow(null))
    }
    /* END - Container Watch thunk performWatchTotalDataDelete after execute code. */

}

export const callGetWatchList = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callGetWatchList before execute code. */
    if (
        (
            reducerState.watchTotalData &&
            reducerState.watchTotalData.data.length < 25
        ) ||
        (
            reducerState.watchTotalData &&
            reducerState.watchTotalData.totalDataCount === reducerState.watchTotalData.data.length
        )
    ) {
        GlobalUtil.logger.log(isDev, 'callGetLibraryList full data')
        return
    }
    /* END - Container Watch thunk callGetWatchList before execute code. */

    dispatch(actionWatch.callGetWatchList())

    /* START - Container Watch thunk callGetWatchList after execute code. */
    util.call<
        void,
        Schemes.ICallGetObservationListRequest,
        Schemes.ICallGetObservationListResponse,
        Service.IWatchListResponse,
        Service.IWatchListRequestParams,
        Schemes.ICallGetObservationListParams
    >({
        converterParams: Converters.ConverterWatchListParams,
        urlCall: util.urlConfig.observation.callGetObservationList({
            page: reducerState.watchList.data
                ? reducerState.watchList.data.page + 1
                : 1,
        }),
        converterResponse: Converters.ConverterWatchListResponse,
        onSuccess: (response: Models.IResponseData<Service.IWatchListResponse>) => {
            if (response.data) {
                dispatch(actionWatch.callGetWatchListSuccess(response.data))
            } else {
                dispatch(actionWatch.callGetWatchListFailure(util.noDataError))
            }

            dispatch(performWatchTotalData(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionWatch.callGetWatchListFailure(error))
        },
        onResponseMock: WatchMock.callGetWatchListMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callGetWatchList after execute code. */

}

export const callPostWatchCreate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callPostWatchCreate before execute code. */
    if (!reducerState.inputWatchRow) {
        return
    }
    /* END - Container Watch thunk callPostWatchCreate before execute code. */

    dispatch(actionWatch.callPostWatchCreate())

    /* START - Container Watch thunk callPostWatchCreate after execute code. */
    util.call<
        Service.IWatchRequest,
        Schemes.ICallPostObservationRequest,
        Schemes.ICallPostObservationResponse,
        Service.IWatchListResponseItem
    >({
        dataRequest: {
            ticker: reducerState.inputWatchRow.tiker,
            comment: reducerState.inputWatchRow.comment,
            commentTitle: reducerState.inputWatchRow.commentTitle,
            fileList: reducerState.inputWatchRow.fileList,
        },
        converterRequest: Converters.ConverteWatchCreateRequest,
        urlCall: util.urlConfig.observation.callPostObservation(),
        converterResponse: Converters.ConverterWatchItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IWatchListResponseItem>) => {
            if (response.data) {
                dispatch(actionWatch.callPostWatchCreateSuccess(response.data))
            } else {
                dispatch(actionWatch.callPostWatchCreateFailure(util.noDataError))
            }

            dispatch(performWatchTotalDataCreate(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionWatch.callPostWatchCreateFailure(error))
        },
        onResponseMock: WatchMock.callPostWatchCreateMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callPostWatchCreate after execute code. */

}

export const callGetWatchItem = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callGetWatchItem before execute code. */
    /* END - Container Watch thunk callGetWatchItem before execute code. */

    dispatch(actionWatch.callGetWatchItem())

    /* START - Container Watch thunk callGetWatchItem after execute code. */
    util.call<
        void,
        Schemes.ICallGetObservationRequest,
        Schemes.ICallGetObservationResponse,
        Service.IWatchListResponseItem
    >({
        urlCall: util.urlConfig.observation.callGetObservation(''),
        converterResponse: Converters.ConverterWatchItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IWatchListResponseItem>) => {
            if (response.data) {
                dispatch(actionWatch.callGetWatchItemSuccess(response.data))
            } else {
                dispatch(actionWatch.callGetWatchItemFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionWatch.callGetWatchItemFailure(error))
        },
        onResponseMock: WatchMock.callGetWatchItemMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callGetWatchItem after execute code. */

}

export const callPutWatchUpdate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callPutWatchUpdate before execute code. */
    if (!reducerState.inputWatchRow) {
        return
    }
    /* END - Container Watch thunk callPutWatchUpdate before execute code. */

    dispatch(actionWatch.callPutWatchUpdate())

    /* START - Container Watch thunk callPutWatchUpdate after execute code. */
    util.call<
        Service.IWatchRequest,
        Schemes.ICallPutObservationRequest,
        Schemes.ICallPutObservationResponse,
        Service.IWatchListResponseItem
    >({
        dataRequest: {
            ticker: reducerState.inputWatchRow.tiker,
            comment: reducerState.inputWatchRow.comment,
            commentTitle: reducerState.inputWatchRow.commentTitle,
            fileList: reducerState.inputWatchRow.fileList,
        },
        converterRequest: Converters.ConverteWatchCreateRequest,
        urlCall: util.urlConfig.observation.callPutObservation(reducerState.inputWatchRow.id),
        converterResponse: Converters.ConverterWatchItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IWatchListResponseItem>) => {
            if (response.data) {
                dispatch(actionWatch.callPutWatchUpdateSuccess(response.data))
            } else {
                dispatch(actionWatch.callPutWatchUpdateFailure(util.noDataError))
            }

            dispatch(performWatchTotalDataUpdate(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionWatch.callPutWatchUpdateFailure(error))
        },
        onResponseMock: WatchMock.callPutWatchUpdateMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callPutWatchUpdate after execute code. */

}

export const callDeleteWatchDelete = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callDeleteWatchDelete before execute code. */
    if (!reducerState.inputWatchRow) {
        return
    }
    /* END - Container Watch thunk callDeleteWatchDelete before execute code. */

    dispatch(actionWatch.callDeleteWatchDelete())

    /* START - Container Watch thunk callDeleteWatchDelete after execute code. */
    util.call<
        void,
        Schemes.ICallDeleteObservationRequest,
        Schemes.ICallDeleteObservationResponse,
        Service.IWatchListResponseItem
    >({
        urlCall: util.urlConfig.observation.callDeleteObservation(reducerState.inputWatchRow.id),
        converterResponse: Converters.ConverterWatchItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IWatchListResponseItem>) => {
            if (response.data) {
                dispatch(actionWatch.callDeleteWatchDeleteSuccess(response.data))
            } else {
                dispatch(actionWatch.callDeleteWatchDeleteFailure(util.noDataError))
            }

            dispatch(performWatchTotalDataDelete(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionWatch.callDeleteWatchDeleteFailure(error))
        },
        onResponseMock: WatchMock.callDeleteWatchDeleteMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callDeleteWatchDelete after execute code. */

}

export const callGetFile = (fileId: string) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callGetFile before execute code. */
    /* END - Container Watch thunk callGetFile before execute code. */

    dispatch(actionWatch.callGetFile())

    /* START - Container Watch thunk callGetFile after execute code. */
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

                dispatch(actionWatch.callGetFileSuccess(response.data))
            } else {
                dispatch(actionWatch.callGetFileFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionWatch.callGetFileFailure(error))
        },
        onResponseMock: FileMock.callGetFileMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callGetFile after execute code. */

}

export const callPostFileUpload = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callPostFileUpload before execute code. */
    /* END - Container Watch thunk callPostFileUpload before execute code. */

    dispatch(actionWatch.callPostFileUpload())

    /* START - Container Watch thunk callPostFileUpload after execute code. */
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
                dispatch(actionWatch.callPostFileUploadSuccess(response.data))
            } else {
                dispatch(actionWatch.callPostFileUploadFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionWatch.callPostFileUploadFailure(error))
        },
        onResponseMock: FileMock.callPostFileUploadMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callPostFileUpload after execute code. */

}

export const callPostFileListUpload = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callPostFileListUpload before execute code. */
    if (!reducerState.inputFileListForUpload || !reducerState.inputFileListForUpload.fileList) {
        return
    }
    /* END - Container Watch thunk callPostFileListUpload before execute code. */

    dispatch(actionWatch.callPostFileListUpload())

    /* START - Container Watch thunk callPostFileListUpload after execute code. */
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
                dispatch(actionWatch.callPostFileListUploadFailure(util.noDataError))
                return
            }

            const result: Models.IUploadedFileListData = {
                rowId: reducerState.inputFileListForUpload
                    ? reducerState.inputFileListForUpload.rowId
                    : '',
                fileList: fileInfoList,
            }

            dispatch(actionWatch.callPostFileListUploadSuccess(result))
            dispatch(performInputUploadedFileList(result))
        })
        .finally(() => {
            dispatch(performInputFileListForUpload(null))
        })
    /* END - Container Watch thunk callPostFileListUpload after execute code. */

}

export const callGetFileInfo = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callGetFileInfo before execute code. */
    /* END - Container Watch thunk callGetFileInfo before execute code. */

    dispatch(actionWatch.callGetFileInfo())

    /* START - Container Watch thunk callGetFileInfo after execute code. */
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
                dispatch(actionWatch.callGetFileInfoSuccess(response.data))
            } else {
                dispatch(actionWatch.callGetFileInfoFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionWatch.callGetFileInfoFailure(error))
        },
        onResponseMock: FileMock.callGetFileInfoMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callGetFileInfo after execute code. */

}

export const callPutFileUpdate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callPutFileUpdate before execute code. */
    /* END - Container Watch thunk callPutFileUpdate before execute code. */

    dispatch(actionWatch.callPutFileUpdate())

    /* START - Container Watch thunk callPutFileUpdate after execute code. */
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
                dispatch(actionWatch.callPutFileUpdateSuccess(response.data))
            } else {
                dispatch(actionWatch.callPutFileUpdateFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionWatch.callPutFileUpdateFailure(error))
        },
        onResponseMock: FileMock.callPutFileUpdateMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callPutFileUpdate after execute code. */

}

export const callDeleteFileDelete = (rowId: string, fileId: string) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callDeleteFileDelete before execute code. */
    /* END - Container Watch thunk callDeleteFileDelete before execute code. */

    dispatch(actionWatch.callDeleteFileDelete())

    /* START - Container Watch thunk callDeleteFileDelete after execute code. */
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
                dispatch(actionWatch.callDeleteFileDeleteSuccess(response.data))

                if (reducerState.watchTotalData) {
                    const updateRow: Models.IWatchTotalDataItem | undefined = reducerState.watchTotalData.data.find((value: Models.IWatchTotalDataItem) => {
                        return value.id === rowId
                    })

                    if (updateRow && response.data.id) {
                        dispatch(performInputWatchRow({
                            id: updateRow.id,
                            tiker: updateRow.tiker,
                            commentTitle: updateRow.commentTitle,
                            comment: updateRow.comment,
                            fileList: util.deleteFileList(updateRow.fileInfoList, response.data),
                            isNewRow: false,
                            isDeleteRow: false,
                        }))
                    }
                }
            } else {
                dispatch(actionWatch.callDeleteFileDeleteFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionWatch.callDeleteFileDeleteFailure(error))
        },
        onResponseMock: FileMock.callDeleteFileDeleteMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callDeleteFileDelete after execute code. */

}

export const performContainerInit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk performContainerInit before execute code. */
    /* END - Container Watch thunk performContainerInit before execute code. */

    dispatch(actionWatch.performContainerInit())

    /* START - Container Watch thunk performContainerInit after execute code. */
    {
        dispatch(callGetWatchList())
    }
    /* END - Container Watch thunk performContainerInit after execute code. */

}
