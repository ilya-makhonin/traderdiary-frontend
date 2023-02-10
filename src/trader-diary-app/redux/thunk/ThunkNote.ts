/**
 * Thunk of Note container.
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

import * as actionNote from '../action/ActionNote'

import * as util from '../../common/Util'

import * as NoteMock from '../../mock/MockNote'
import * as FileMock from '../../mock/MockFile'

const isDev: boolean = Config.getIsDevelopmentMode()
const isMockEnabled: boolean = Config.getIsMockEnabled().isEnabledNoteMock

export const getInstanceReducerState = (state: State.IRootState): State.INoteState => {
    return state.reducerNote
}

export const performInputNewNoteRow = (inputNewNoteRow: Models.INoteOnChangeNewRowData | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk performInputNewNoteRow before execute code. */
    /* END - Container Note thunk performInputNewNoteRow before execute code. */

    dispatch(actionNote.performInputNewNoteRow(inputNewNoteRow))

    /* START - Container Note thunk performInputNewNoteRow after execute code. */
    if (inputNewNoteRow) {
        if (inputNewNoteRow.fileList.length > 0) {
            dispatch(performInputFileListForUpload({
                rowId: '',
                fileList: inputNewNoteRow.fileList,
            }))
            return
        }

        dispatch(performInputNoteRow({
            id: '',
            date: new Date(),
            title: inputNewNoteRow.title,
            comment: inputNewNoteRow.comment,
            fileList: [],
            isNewRow: true,
            isDeleteRow: false,
        }))
    }
    /* END - Container Note thunk performInputNewNoteRow after execute code. */

}

export const performInputFileListForUpload = (inputFileListForUpload: Models.IFileListForUpload | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk performInputFileListForUpload before execute code. */
    /* END - Container Note thunk performInputFileListForUpload before execute code. */

    dispatch(actionNote.performInputFileListForUpload(inputFileListForUpload))

    /* START - Container Note thunk performInputFileListForUpload after execute code. */
    {
        dispatch(callPostFileListUpload())
    }
    /* END - Container Note thunk performInputFileListForUpload after execute code. */

}

export const performInputUploadedFileList = (inputUploadedFileList: Models.IUploadedFileListData | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk performInputUploadedFileList before execute code. */
    /* END - Container Note thunk performInputUploadedFileList before execute code. */

    dispatch(actionNote.performInputUploadedFileList(inputUploadedFileList))

    /* START - Container Note thunk performInputUploadedFileList after execute code. */
    if (inputUploadedFileList) {
        const data: Models.IUploadedFileListData = inputUploadedFileList

        if (inputUploadedFileList.rowId && reducerState.noteTotalData) {
            const updateRow: Models.INoteTotalDataItem | undefined = reducerState.noteTotalData.data.find((value: Models.INoteTotalDataItem) => {
                return value.id === data.rowId
            })

            if (updateRow && data.fileList) {
                dispatch(performInputNoteRow({
                    id: updateRow.id,
                    date: new Date(),
                    title: updateRow.title,
                    comment: updateRow.comment,
                    fileList: util.concateFileList(updateRow.fileInfoList, data.fileList),
                    isNewRow: false,
                    isDeleteRow: false,
                }))
            }
        }  else if (reducerState.inputNewNoteRow) {
            dispatch(performInputNoteRow({
                id: '',
                date: new Date(),
                title: reducerState.inputNewNoteRow.title,
                comment: reducerState.inputNewNoteRow.comment,
                fileList: util.convertFileList(data.fileList),
                isNewRow: true,
                isDeleteRow: false,
            }))
        }
    }
    /* END - Container Note thunk performInputUploadedFileList after execute code. */

}

export const performInputNoteRow = (data: Models.INoteOnChangeData | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk performInputNoteRow before execute code. */
    /* END - Container Note thunk performInputNoteRow before execute code. */

    dispatch(actionNote.performInputNoteRow(data))

    /* START - Container Note thunk performInputNoteRow after execute code. */
    if (data) {
        if (data.isNewRow) {
            dispatch(callPostNoteCreate())
        } else if (data.isDeleteRow) {
            dispatch(callDeleteNoteDelete())
        } else {
            dispatch(callPutNoteUpdate())
        }
    }
    /* END - Container Note thunk performInputNoteRow after execute code. */

}

export const performNoteTotalData = (newNoteTotalData: Service.INoteListResponse | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk performNoteTotalData before execute code. */
    /* END - Container Note thunk performNoteTotalData before execute code. */

    dispatch(actionNote.performNoteTotalData(newNoteTotalData))

    /* START - Container Note thunk performNoteTotalData after execute code. */
    /* END - Container Note thunk performNoteTotalData after execute code. */

}

export const performNoteTotalDataCreate = (newNoteTotalDataCreate: Service.INoteListResponseItem | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk performNoteTotalDataCreate before execute code. */
    /* END - Container Note thunk performNoteTotalDataCreate before execute code. */

    dispatch(actionNote.performNoteTotalDataCreate(newNoteTotalDataCreate))

    /* START - Container Note thunk performNoteTotalDataCreate after execute code. */
    {
        dispatch(performInputNoteRow(null))
    }
    /* END - Container Note thunk performNoteTotalDataCreate after execute code. */

}

export const performNoteTotalDataUpdate = (newNoteTotalDataUpdate: Service.INoteListResponseItem | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk performNoteTotalDataUpdate before execute code. */
    /* END - Container Note thunk performNoteTotalDataUpdate before execute code. */

    dispatch(actionNote.performNoteTotalDataUpdate(newNoteTotalDataUpdate))

    /* START - Container Note thunk performNoteTotalDataUpdate after execute code. */
    {
        dispatch(performInputNoteRow(null))
    }
    /* END - Container Note thunk performNoteTotalDataUpdate after execute code. */

}

export const performNoteTotalDataDelete = (newNoteTotalDataDelete: Service.INoteListResponseItem | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk performNoteTotalDataDelete before execute code. */
    /* END - Container Note thunk performNoteTotalDataDelete before execute code. */

    dispatch(actionNote.performNoteTotalDataDelete(newNoteTotalDataDelete))

    /* START - Container Note thunk performNoteTotalDataDelete after execute code. */
    {
        dispatch(performInputNoteRow(null))
    }
    /* END - Container Note thunk performNoteTotalDataDelete after execute code. */

}

export const callGetNoteList = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk callGetNoteList before execute code. */
    if (
        (
            reducerState.noteTotalData &&
            reducerState.noteTotalData.data.length < 25
        ) ||
        (
            reducerState.noteTotalData &&
            reducerState.noteTotalData.totalDataCount === reducerState.noteTotalData.data.length
        )
    ) {
        GlobalUtil.logger.log(isDev, 'callGetLibraryList full data')
        return
    }
    /* END - Container Note thunk callGetNoteList before execute code. */

    dispatch(actionNote.callGetNoteList())

    /* START - Container Note thunk callGetNoteList after execute code. */
    util.call<
        void,
        Schemes.ICallGetNoteListRequest,
        Schemes.ICallGetNoteListResponse,
        Service.INoteListResponse,
        Service.INoteListRequestParams,
        Schemes.ICallGetNoteListParams
    >({
        converterParams: Converters.ConverterNoteListParams,
        urlCall: util.urlConfig.note.callGetNoteList({
            page: reducerState.noteList.data
                ? reducerState.noteList.data.page + 1
                : 1,
        }),
        converterResponse: Converters.ConverterNoteListResponse,
        onSuccess: (response: Models.IResponseData<Service.INoteListResponse>) => {
            if (response.data) {
                dispatch(actionNote.callGetNoteListSuccess(response.data))
            } else {
                dispatch(actionNote.callGetNoteListFailure(util.noDataError))
            }

            dispatch(performNoteTotalData(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionNote.callGetNoteListFailure(error))
        },
        onResponseMock: NoteMock.callGetNoteListMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Note thunk callGetNoteList after execute code. */

}

export const callPostNoteCreate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk callPostNoteCreate before execute code. */
    if (!reducerState.inputNoteRow) {
        return
    }
    /* END - Container Note thunk callPostNoteCreate before execute code. */

    dispatch(actionNote.callPostNoteCreate())

    /* START - Container Note thunk callPostNoteCreate after execute code. */
    util.call<
        Service.INoteRequest,
        Schemes.ICallPostNoteRequest,
        Schemes.ICallPostNoteResponse,
        Service.INoteListResponseItem
    >({
        dataRequest: {
            title: reducerState.inputNoteRow.title,
            comment: reducerState.inputNoteRow.comment,
            fileList: reducerState.inputNoteRow.fileList,
        },
        converterRequest: Converters.ConverteNoteCreateRequest,
        urlCall: util.urlConfig.note.callPostNote(),
        converterResponse: Converters.ConverterNoteItemResponse,
        onSuccess: (response: Models.IResponseData<Service.INoteListResponseItem>) => {
            if (response.data) {
                dispatch(actionNote.callPostNoteCreateSuccess(response.data))
            } else {
                dispatch(actionNote.callPostNoteCreateFailure(util.noDataError))
            }

            dispatch(performNoteTotalDataCreate(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionNote.callPostNoteCreateFailure(error))
        },
        onResponseMock: NoteMock.callPostNoteCreateMock,
        isMockEnabled: isMockEnabled,
    })

    /* END - Container Note thunk callPostNoteCreate after execute code. */

}

export const callGetNoteItem = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk callGetNoteItem before execute code. */
    /* END - Container Note thunk callGetNoteItem before execute code. */

    dispatch(actionNote.callGetNoteItem())

    /* START - Container Note thunk callGetNoteItem after execute code. */
    util.call<
        void,
        Schemes.ICallGetNoteRequest,
        Schemes.ICallGetNoteResponse,
        Service.INoteListResponseItem
    >({
        urlCall: util.urlConfig.note.callGetNote(''),
        converterResponse: Converters.ConverterNoteItemResponse,
        onSuccess: (response: Models.IResponseData<Service.INoteListResponseItem>) => {
            if (response.data) {
                dispatch(actionNote.callGetNoteItemSuccess(response.data))
            } else {
                dispatch(actionNote.callGetNoteItemFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionNote.callGetNoteItemFailure(error))
        },
        onResponseMock: NoteMock.callGetNoteItemMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Note thunk callGetNoteItem after execute code. */

}

export const callPutNoteUpdate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk callPutNoteUpdate before execute code. */
    if (!reducerState.inputNoteRow) {
        return
    }
    /* END - Container Note thunk callPutNoteUpdate before execute code. */

    dispatch(actionNote.callPutNoteUpdate())

    /* START - Container Note thunk callPutNoteUpdate after execute code. */
    util.call<
        Service.INoteRequest,
        Schemes.ICallPutNoteRequest,
        Schemes.ICallPutNoteResponse,
        Service.INoteListResponseItem
    >({
        dataRequest: {
            title: reducerState.inputNoteRow.title,
            comment: reducerState.inputNoteRow.comment,
            fileList: reducerState.inputNoteRow.fileList,
        },
        converterRequest: Converters.ConverteNoteCreateRequest,
        urlCall: util.urlConfig.note.callPutNote(reducerState.inputNoteRow.id),
        converterResponse: Converters.ConverterNoteItemResponse,
        onSuccess: (response: Models.IResponseData<Service.INoteListResponseItem>) => {
            if (response.data) {
                dispatch(actionNote.callPutNoteUpdateSuccess(response.data))
            } else {
                dispatch(actionNote.callPutNoteUpdateFailure(util.noDataError))
            }

            dispatch(performNoteTotalDataUpdate(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionNote.callPutNoteUpdateFailure(error))
        },
        onResponseMock: NoteMock.callPutNoteUpdateMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Note thunk callPutNoteUpdate after execute code. */

}

export const callDeleteNoteDelete = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk callDeleteNoteDelete before execute code. */
    if (!reducerState.inputNoteRow) {
        return
    }
    /* END - Container Note thunk callDeleteNoteDelete before execute code. */

    dispatch(actionNote.callDeleteNoteDelete())

    /* START - Container Note thunk callDeleteNoteDelete after execute code. */
    util.call<
        void,
        Schemes.ICallDeleteNoteRequest,
        Schemes.ICallDeleteNoteResponse,
        Service.INoteListResponseItem
    >({
        urlCall: util.urlConfig.note.callDeleteNote(reducerState.inputNoteRow.id),
        converterResponse: Converters.ConverterNoteItemResponse,
        onSuccess: (response: Models.IResponseData<Service.INoteListResponseItem>) => {
            if (response.data) {
                dispatch(actionNote.callDeleteNoteDeleteSuccess(response.data))
            } else {
                dispatch(actionNote.callDeleteNoteDeleteFailure(util.noDataError))
            }

            dispatch(performNoteTotalDataDelete(response.data))
        },
        onError: (error: Service.IError) => {
            dispatch(actionNote.callDeleteNoteDeleteFailure(error))
        },
        onResponseMock: NoteMock.callDeleteNoteDeleteMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Note thunk callDeleteNoteDelete after execute code. */

}

export const callGetFile = (fileId: string) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk callGetFile before execute code. */
    /* END - Container Note thunk callGetFile before execute code. */

    dispatch(actionNote.callGetFile())

    /* START - Container Note thunk callGetFile after execute code. */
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

                dispatch(actionNote.callGetFileSuccess(response.data))
            } else {
                dispatch(actionNote.callGetFileFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionNote.callGetFileFailure(error))
        },
        onResponseMock: FileMock.callGetFileMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Note thunk callGetFile after execute code. */

}

export const callPostFileUpload = (rowId: string, file: File) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk callPostFileUpload before execute code. */
    /* END - Container Note thunk callPostFileUpload before execute code. */

    dispatch(actionNote.callPostFileUpload())

    /* START - Container Note thunk callPostFileUpload after execute code. */
    util.call<
        Service.IFileRequest,
        Schemes.ICallPostFileRequest,
        Schemes.ICallPostFileResponse,
        Service.IFileInfoResponse
    >({
        dataRequest: {
            file: file,
        },
        converterRequest: Converters.ConverterFileRequest,
        urlCall: util.urlConfig.file.callPostFile(),
        converterResponse: Converters.ConverterFileItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IFileInfoResponse>) => {
            if (response.data) {
                dispatch(actionNote.callPostFileUploadSuccess(response.data))
            } else {
                dispatch(actionNote.callPostFileUploadFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionNote.callPostFileUploadFailure(error))
        },
        onResponseMock: FileMock.callPostFileUploadMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Note thunk callPostFileUpload after execute code. */

}

export const callPostFileListUpload = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk callPostFileListUpload before execute code. */
    if (!reducerState.inputFileListForUpload || !reducerState.inputFileListForUpload.fileList) {
        return
    }
    /* END - Container Note thunk callPostFileListUpload before execute code. */

    dispatch(actionNote.callPostFileListUpload())

    /* START - Container Note thunk callPostFileListUpload after execute code. */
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
                dispatch(actionNote.callPostFileListUploadFailure(util.noDataError))
                return
            }

            const result: Models.IUploadedFileListData = {
                rowId: reducerState.inputFileListForUpload
                    ? reducerState.inputFileListForUpload.rowId
                    : '',
                fileList: fileInfoList,
            }

            dispatch(actionNote.callPostFileListUploadSuccess(result))
            dispatch(performInputUploadedFileList(result))
        })
        .finally(() => {
            dispatch(performInputFileListForUpload(null))
        })
    /* END - Container Note thunk callPostFileListUpload after execute code. */

}

export const callGetFileInfo = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk callGetFileInfo before execute code. */
    /* END - Container Note thunk callGetFileInfo before execute code. */

    dispatch(actionNote.callGetFileInfo())

    /* START - Container Note thunk callGetFileInfo after execute code. */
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
                dispatch(actionNote.callGetFileInfoSuccess(response.data))
            } else {
                dispatch(actionNote.callGetFileInfoFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionNote.callGetFileInfoFailure(error))
        },
        onResponseMock: FileMock.callGetFileInfoMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Note thunk callGetFileInfo after execute code. */

}

export const callPutFileUpdate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk callPutFileUpdate before execute code. */
    /* END - Container Note thunk callPutFileUpdate before execute code. */

    dispatch(actionNote.callPutFileUpdate())

    /* START - Container Note thunk callPutFileUpdate after execute code. */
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
                dispatch(actionNote.callPutFileUpdateSuccess(response.data))
            } else {
                dispatch(actionNote.callPutFileUpdateFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionNote.callPutFileUpdateFailure(error))
        },
        onResponseMock: FileMock.callPutFileUpdateMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Note thunk callPutFileUpdate after execute code. */

}

export const callDeleteFileDelete = (rowId: string, fileId: string) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk callDeleteFileDelete before execute code. */
    /* END - Container Note thunk callDeleteFileDelete before execute code. */

    dispatch(actionNote.callDeleteFileDelete())

    /* START - Container Note thunk callDeleteFileDelete after execute code. */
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
                dispatch(actionNote.callDeleteFileDeleteSuccess(response.data))
            } else {
                dispatch(actionNote.callDeleteFileDeleteFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionNote.callDeleteFileDeleteFailure(error))
        },
        onResponseMock: FileMock.callDeleteFileDeleteMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Note thunk callDeleteFileDelete after execute code. */

}

export const performContainerInit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk performContainerInit before execute code. */
    /* END - Container Note thunk performContainerInit before execute code. */

    dispatch(actionNote.performContainerInit())

    /* START - Container Note thunk performContainerInit after execute code. */
    {
        dispatch(callGetNoteList())
    }
    /* END - Container Note thunk performContainerInit after execute code. */

}
