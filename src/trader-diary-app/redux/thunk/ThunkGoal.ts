/**
 * Thunk of Goal container.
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

import * as actionGoal from '../action/ActionGoal'

import * as util from '../../common/Util'

import * as GoalMock from '../../mock/MockGoal'
import * as FileMock from '../../mock/MockFile'

const isDev: boolean = Config.getIsDevelopmentMode()
const isMockEnabled: boolean = Config.getIsMockEnabled().isEnabledGoalMock

export const getInstanceReducerState = (state: State.IRootState): State.IGoalState => {
    return state.reducerGoal
}

export const performInputNewGoalRow = (inputNewGoalRow: Models.IGoalOnChangeNewRowData | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk performInputNewGoalRow before execute code. */
    /* END - Container Goal thunk performInputNewGoalRow before execute code. */

    dispatch(actionGoal.performInputNewGoalRow(inputNewGoalRow))

    /* START - Container Goal thunk performInputNewGoalRow after execute code. */
    if (inputNewGoalRow) {
        if (inputNewGoalRow.fileList.length > 0) {
            dispatch(performInputFileListForUpload({
                rowId: '',
                fileList: inputNewGoalRow.fileList,
            }))
            return
        }

        dispatch(performInputGoalRow({
            id: '',
            title: inputNewGoalRow.title,
            text: inputNewGoalRow.text,
            endDate: inputNewGoalRow.endDate,
            commentTitle: inputNewGoalRow.commentTitle,
            comment: inputNewGoalRow.comment,
            fileList: [],
            isNewRow: true,
            isDeleteRow: false,
        }))
    }
    /* END - Container Goal thunk performInputNewGoalRow after execute code. */

}

export const performInputFileListForUpload = (inputFileListForUpload: Models.IFileListForUpload | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk performInputFileListForUpload before execute code. */
    /* END - Container Goal thunk performInputFileListForUpload before execute code. */

    dispatch(actionGoal.performInputFileListForUpload(inputFileListForUpload))

    /* START - Container Goal thunk performInputFileListForUpload after execute code. */
    {
        dispatch(callPostFileListUpload())
    }
    /* END - Container Goal thunk performInputFileListForUpload after execute code. */

}

export const performInputUploadedFileList = (inputUploadedFileList: Models.IUploadedFileListData | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk performInputUploadedFileList before execute code. */
    /* END - Container Goal thunk performInputUploadedFileList before execute code. */

    dispatch(actionGoal.performInputUploadedFileList(inputUploadedFileList))

    /* START - Container Goal thunk performInputUploadedFileList after execute code. */
    if (inputUploadedFileList) {
        const data: Models.IUploadedFileListData = inputUploadedFileList

        if (inputUploadedFileList.rowId && reducerState.goalTotalData) {
            const updateRow: Models.IGoalTotalDataItem | undefined = reducerState.goalTotalData.data.find((value: Models.IGoalTotalDataItem) => {
                return value.id === data.rowId
            })

            if (updateRow && data.fileList) {
                dispatch(performInputGoalRow({
                    id: updateRow.id,
                    title: updateRow.title,
                    text: updateRow.text,
                    endDate: updateRow.endDate,
                    commentTitle: updateRow.commentTitle,
                    comment: updateRow.comment,
                    fileList: util.concateFileList(updateRow.fileInfoList, data.fileList),
                    isNewRow: false,
                    isDeleteRow: false,
                }))
            }
        }  else if (reducerState.inputNewGoalRow) {
            dispatch(performInputGoalRow({
                id: '',
                title: reducerState.inputNewGoalRow.title,
                text: reducerState.inputNewGoalRow.text,
                endDate: reducerState.inputNewGoalRow.endDate,
                commentTitle: reducerState.inputNewGoalRow.commentTitle,
                comment: reducerState.inputNewGoalRow.comment,
                fileList: util.convertFileList(data.fileList),
                isNewRow: true,
                isDeleteRow: false,
            }))
        }
    }
    /* END - Container Goal thunk performInputUploadedFileList after execute code. */

}

export const performInputGoalRow = (inputGoalRow: Models.IGoalOnChangeData | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk performInputGoalRow before execute code. */
    /* END - Container Goal thunk performInputGoalRow before execute code. */

    dispatch(actionGoal.performInputGoalRow(inputGoalRow))

    /* START - Container Goal thunk performInputGoalRow after execute code. */
    if (inputGoalRow) {
        if (reducerState.inputUploadedFileList) {
            dispatch(performInputUploadedFileList(null))
        }

        if (reducerState.inputNewGoalRow) {
            dispatch(performInputNewGoalRow(null))
        }

        if (inputGoalRow.isNewRow) {
            dispatch(callPostGoalCreate())
        } else if (inputGoalRow.isDeleteRow) {
            dispatch(callDeleteGoalDelete())
        } else {
            dispatch(callPutGoalUpdate())
        }
    }
    /* END - Container Goal thunk performInputGoalRow after execute code. */

}

export const performGoalTotalData = (newGoalTotalData: Service.IGoalListResponse | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk performGoalTotalData before execute code. */
    /* END - Container Goal thunk performGoalTotalData before execute code. */

    dispatch(actionGoal.performGoalTotalData(newGoalTotalData))

    /* START - Container Goal thunk performGoalTotalData after execute code. */
    /* END - Container Goal thunk performGoalTotalData after execute code. */

}

export const performGoalTotalDataCreate = (newGoalTotalDataCreate: Service.IGoalListResponseItem | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk performGoalTotalDataCreate before execute code. */
    /* END - Container Goal thunk performGoalTotalDataCreate before execute code. */

    dispatch(actionGoal.performGoalTotalDataCreate(newGoalTotalDataCreate))

    /* START - Container Goal thunk performGoalTotalDataCreate after execute code. */
    {
        dispatch(performInputGoalRow(null))
    }
    /* END - Container Goal thunk performGoalTotalDataCreate after execute code. */

}

export const performGoalTotalDataUpdate = (newGoalTotalDataUpdate: Service.IGoalListResponseItem | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk performGoalTotalDataUpdate before execute code. */
    /* END - Container Goal thunk performGoalTotalDataUpdate before execute code. */

    dispatch(actionGoal.performGoalTotalDataUpdate(newGoalTotalDataUpdate))

    /* START - Container Goal thunk performGoalTotalDataUpdate after execute code. */
    {
        dispatch(performInputGoalRow(null))
    }
    /* END - Container Goal thunk performGoalTotalDataUpdate after execute code. */

}

export const performGoalTotalDataDelete = (newGoalTotalDataDelete: Service.IGoalListResponseItem | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk performGoalTotalDataDelete before execute code. */
    /* END - Container Goal thunk performGoalTotalDataDelete before execute code. */

    dispatch(actionGoal.performGoalTotalDataDelete(newGoalTotalDataDelete))

    /* START - Container Goal thunk performGoalTotalDataDelete after execute code. */
    {
        dispatch(performInputGoalRow(null))
    }
    /* END - Container Goal thunk performGoalTotalDataDelete after execute code. */

}

export const callGetGoalList = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk callGetGoalList before execute code. */
    if (
        (
            reducerState.goalTotalData &&
            reducerState.goalTotalData.data.length < 25
        ) ||
        (
            reducerState.goalTotalData &&
            reducerState.goalTotalData.totalDataCount === reducerState.goalTotalData.data.length
        )
    ) {
        GlobalUtil.logger.log(isDev, 'callGetLibraryList full data')
        return
    }
    /* END - Container Goal thunk callGetGoalList before execute code. */

    dispatch(actionGoal.callGetGoalList())

    /* START - Container Goal thunk callGetGoalList after execute code. */
    util.call<
        void,
        Schemes.ICallGetTargetListRequest,
        Schemes.ICallGetTargetListResponse,
        Service.IGoalListResponse,
        Service.IGoalListRequestParams,
        Schemes.ICallGetTargetListParams
    >({
        converterParams: Converters.ConverterGoalListParams,
        urlCall: util.urlConfig.target.callGetTargetList({
            page: reducerState.goalList.data
                ? reducerState.goalList.data.page + 1
                : 1,
        }),
        converterResponse: Converters.ConverterGoalListResponse,
        onSuccess: (response: Models.IResponseData<Service.IGoalListResponse>) => {
            if (response.data) {
                dispatch(actionGoal.callGetGoalListSuccess(response.data))
            } else {
                dispatch(actionGoal.callGetGoalListFailure(util.noDataError))
            }

            dispatch(performGoalTotalData(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionGoal.callGetGoalListFailure(error))
        },
        onResponseMock: GoalMock.callGetGoalListMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Goal thunk callGetGoalList after execute code. */

}

export const callPostGoalCreate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk callPostGoalCreate before execute code. */
    if (!reducerState.inputGoalRow) {
        return
    }
    /* END - Container Goal thunk callPostGoalCreate before execute code. */

    dispatch(actionGoal.callPostGoalCreate())

    /* START - Container Goal thunk callPostGoalCreate after execute code. */
    util.call<
        Service.IGoalRequest,
        Schemes.ICallPostTargetRequest,
        Schemes.ICallPostTargetResponse,
        Service.IGoalListResponseItem
    >({
        dataRequest: {
            title: reducerState.inputGoalRow.title,
            text: reducerState.inputGoalRow.text,
            endDate: reducerState.inputGoalRow.endDate,
            comment: reducerState.inputGoalRow.comment,
            commentTitle: reducerState.inputGoalRow.commentTitle,
            fileList: reducerState.inputGoalRow.fileList,
        },
        converterRequest: Converters.ConverteGoalCreateRequest,
        urlCall: util.urlConfig.target.callPostTarget(),
        converterResponse: Converters.ConverterGoalItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IGoalListResponseItem>) => {
            if (response.data) {
                dispatch(actionGoal.callPostGoalCreateSuccess(response.data))
            } else {
                dispatch(actionGoal.callPostGoalCreateFailure(util.noDataError))
            }

            dispatch(performGoalTotalDataCreate(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionGoal.callPostGoalCreateFailure(error))
        },
        onResponseMock: GoalMock.callPostGoalCreateMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Goal thunk callPostGoalCreate after execute code. */

}

export const callGetGoalItem = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk callGetGoalItem before execute code. */
    /* END - Container Goal thunk callGetGoalItem before execute code. */

    dispatch(actionGoal.callGetGoalItem())

    /* START - Container Goal thunk callGetGoalItem after execute code. */
    util.call<
        void,
        Schemes.ICallGetTargetRequest,
        Schemes.ICallGetTargetResponse,
        Service.IGoalListResponseItem
    >({
        urlCall: util.urlConfig.target.callGetTarget(''),
        converterResponse: Converters.ConverterGoalItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IGoalListResponseItem>) => {
            if (response.data) {
                dispatch(actionGoal.callGetGoalItemSuccess(response.data))
            } else {
                dispatch(actionGoal.callGetGoalItemFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionGoal.callGetGoalItemFailure(error))
        },
        onResponseMock: GoalMock.callGetGoalItemMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Goal thunk callGetGoalItem after execute code. */

}

export const callPutGoalUpdate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk callPutGoalUpdate before execute code. */
    if (!reducerState.inputGoalRow) {
        return
    }
    /* END - Container Goal thunk callPutGoalUpdate before execute code. */

    dispatch(actionGoal.callPutGoalUpdate())

    /* START - Container Goal thunk callPutGoalUpdate after execute code. */
    util.call<
        Service.IGoalRequest,
        Schemes.ICallPutTargetRequest,
        Schemes.ICallPutTargetResponse,
        Service.IGoalListResponseItem
    >({
        dataRequest: {
            title: reducerState.inputGoalRow.title,
            text: reducerState.inputGoalRow.text,
            endDate: reducerState.inputGoalRow.endDate,
            comment: reducerState.inputGoalRow.comment,
            commentTitle: reducerState.inputGoalRow.commentTitle,
            fileList: reducerState.inputGoalRow.fileList,
        },
        converterRequest: Converters.ConverteGoalCreateRequest,
        urlCall: util.urlConfig.target.callPutTarget(reducerState.inputGoalRow.id),
        converterResponse: Converters.ConverterGoalItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IGoalListResponseItem>) => {
            if (response.data) {
                dispatch(actionGoal.callPutGoalUpdateSuccess(response.data))
            } else {
                dispatch(actionGoal.callPutGoalUpdateFailure(util.noDataError))
            }

            dispatch(performGoalTotalDataUpdate(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionGoal.callPutGoalUpdateFailure(error))
        },
        onResponseMock: GoalMock.callPutGoalUpdateMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Goal thunk callPutGoalUpdate after execute code. */

}

export const callDeleteGoalDelete = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk callDeleteGoalDelete before execute code. */
    if (!reducerState.inputGoalRow) {
        return
    }
    /* END - Container Goal thunk callDeleteGoalDelete before execute code. */

    dispatch(actionGoal.callDeleteGoalDelete())

    /* START - Container Goal thunk callDeleteGoalDelete after execute code. */
    util.call<
        void,
        Schemes.ICallDeleteTargetRequest,
        Schemes.ICallDeleteTargetResponse,
        Service.IGoalListResponseItem
    >({
        urlCall: util.urlConfig.target.callDeleteTarget(reducerState.inputGoalRow.id),
        converterResponse: Converters.ConverterGoalItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IGoalListResponseItem>) => {
            if (response.data) {
                dispatch(actionGoal.callDeleteGoalDeleteSuccess(response.data))
            } else {
                dispatch(actionGoal.callDeleteGoalDeleteFailure(util.noDataError))
            }

            dispatch(performGoalTotalDataDelete(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionGoal.callDeleteGoalDeleteFailure(error))
        },
        onResponseMock: GoalMock.callDeleteGoalDeleteMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Goal thunk callDeleteGoalDelete after execute code. */

}

export const callGetFile = (fileId: string) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk callGetFile before execute code. */
    /* END - Container Goal thunk callGetFile before execute code. */

    dispatch(actionGoal.callGetFile())

    /* START - Container Goal thunk callGetFile after execute code. */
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

                dispatch(actionGoal.callGetFileSuccess(response.data))
            } else {
                dispatch(actionGoal.callGetFileFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionGoal.callGetFileFailure(error))
        },
        onResponseMock: FileMock.callGetFileMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Goal thunk callGetFile after execute code. */

}

export const callPostFileUpload = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk callPostFileUpload before execute code. */
    /* END - Container Goal thunk callPostFileUpload before execute code. */

    dispatch(actionGoal.callPostFileUpload())

    /* START - Container Goal thunk callPostFileUpload after execute code. */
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
                dispatch(actionGoal.callPostFileUploadSuccess(response.data))
            } else {
                dispatch(actionGoal.callPostFileUploadFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionGoal.callPostFileUploadFailure(error))
        },
        onResponseMock: FileMock.callPostFileUploadMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Goal thunk callPostFileUpload after execute code. */

}

export const callPostFileListUpload = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk callPostFileListUpload before execute code. */
    if (!reducerState.inputFileListForUpload || !reducerState.inputFileListForUpload.fileList) {
        return
    }
    /* END - Container Goal thunk callPostFileListUpload before execute code. */

    dispatch(actionGoal.callPostFileListUpload())

    /* START - Container Goal thunk callPostFileListUpload after execute code. */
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
                dispatch(actionGoal.callPostFileListUploadFailure(util.noDataError))
                return
            }

            const result: Models.IUploadedFileListData = {
                rowId: reducerState.inputFileListForUpload
                    ? reducerState.inputFileListForUpload.rowId
                    : '',
                fileList: fileInfoList,
            }

            dispatch(actionGoal.callPostFileListUploadSuccess(result))
            dispatch(performInputUploadedFileList(result))
        })
        .finally(() => {
            dispatch(performInputFileListForUpload(null))
        })
    /* END - Container Goal thunk callPostFileListUpload after execute code. */

}

export const callGetFileInfo = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk callGetFileInfo before execute code. */
    /* END - Container Goal thunk callGetFileInfo before execute code. */

    dispatch(actionGoal.callGetFileInfo())

    /* START - Container Goal thunk callGetFileInfo after execute code. */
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
                dispatch(actionGoal.callGetFileInfoSuccess(response.data))
            } else {
                dispatch(actionGoal.callGetFileInfoFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionGoal.callGetFileInfoFailure(error))
        },
        onResponseMock: FileMock.callGetFileInfoMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Goal thunk callGetFileInfo after execute code. */

}

export const callPutFileUpdate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk callPutFileUpdate before execute code. */
    /* END - Container Goal thunk callPutFileUpdate before execute code. */

    dispatch(actionGoal.callPutFileUpdate())

    /* START - Container Goal thunk callPutFileUpdate after execute code. */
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
                dispatch(actionGoal.callPutFileUpdateSuccess(response.data))
            } else {
                dispatch(actionGoal.callPutFileUpdateFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionGoal.callPutFileUpdateFailure(error))
        },
        onResponseMock: FileMock.callPutFileUpdateMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Goal thunk callPutFileUpdate after execute code. */

}

export const callDeleteFileDelete = (rowId: string, fileId: string) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk callDeleteFileDelete before execute code. */
    /* END - Container Goal thunk callDeleteFileDelete before execute code. */

    dispatch(actionGoal.callDeleteFileDelete())

    /* START - Container Goal thunk callDeleteFileDelete after execute code. */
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
                dispatch(actionGoal.callDeleteFileDeleteSuccess(response.data))

                if (reducerState.goalTotalData) {
                    const updateRow: Models.IGoalTotalDataItem | undefined = reducerState.goalTotalData.data.find((value: Models.IGoalTotalDataItem) => {
                        return value.id === rowId
                    })

                    if (updateRow && response.data.id) {
                        dispatch(performInputGoalRow({
                            id: updateRow.id,
                            title: updateRow.title,
                            text: updateRow.text,
                            endDate: updateRow.endDate,
                            commentTitle: updateRow.commentTitle,
                            comment: updateRow.comment,
                            fileList: util.deleteFileList(updateRow.fileInfoList, response.data),
                            isNewRow: false,
                            isDeleteRow: false,
                        }))
                    }
                }
            } else {
                dispatch(actionGoal.callDeleteFileDeleteFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionGoal.callDeleteFileDeleteFailure(error))
        },
        onResponseMock: FileMock.callDeleteFileDeleteMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Goal thunk callDeleteFileDelete after execute code. */

}

export const performContainerInit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk performContainerInit before execute code. */
    /* END - Container Goal thunk performContainerInit before execute code. */

    dispatch(actionGoal.performContainerInit())

    /* START - Container Goal thunk performContainerInit after execute code. */
    {
        dispatch(callGetGoalList())
    }
    /* END - Container Goal thunk performContainerInit after execute code. */

}
