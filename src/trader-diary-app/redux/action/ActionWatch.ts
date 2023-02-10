/**
 * Actions of Watch container.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

export const PERFORM_INPUT_NEW_WATCH_ROW: string = 'CONTAINER_WATCH_PERFORM_INPUT_NEW_WATCH_ROW'

export const PERFORM_INPUT_FILE_LIST_FOR_UPLOAD: string = 'CONTAINER_WATCH_PERFORM_INPUT_FILE_LIST_FOR_UPLOAD'
export const PERFORM_INPUT_UPLOADED_FILE_LIST: string = 'CONTAINER_WATCH_PERFORM_INPUT_UPLOADED_FILE_LIST'

export const PERFORM_INPUT_WATCH_ROW: string = 'CONTAINER_WATCH_PERFORM_INPUT_WATCH_ROW'

export const PERFORM_WATCH_TOTAL_DATA: string = 'CONTAINER_WATCH_PERFORM_WATCH_TOTAL_DATA'
export const PERFORM_WATCH_TOTAL_DATA_CREATE: string = 'CONTAINER_WATCH_PERFORM_WATCH_TOTAL_DATA_CREATE'
export const PERFORM_WATCH_TOTAL_DATA_UPDATE: string = 'CONTAINER_WATCH_PERFORM_WATCH_TOTAL_DATA_UPDATE'
export const PERFORM_WATCH_TOTAL_DATA_DELETE: string = 'CONTAINER_WATCH_PERFORM_WATCH_TOTAL_DATA_DELETE'

export const PERFORM_CALL_GET_WATCH_LIST: string = 'CONTAINER_WATCH_PERFORM_CALL_GET_WATCH_LIST'
export const PERFORM_CALL_GET_WATCH_LIST_SUCCESS: string = 'CONTAINER_WATCH_PERFORM_CALL_GET_WATCH_LIST_SUCCESS'
export const PERFORM_CALL_GET_WATCH_LIST_FAILURE: string = 'CONTAINER_WATCH_PERFORM_CALL_GET_WATCH_LIST_FAILURE'

export const PERFORM_CALL_POST_WATCH_CREATE: string = 'CONTAINER_WATCH_PERFORM_CALL_POST_WATCH_CREATE'
export const PERFORM_CALL_POST_WATCH_CREATE_SUCCESS: string = 'CONTAINER_WATCH_PERFORM_CALL_POST_WATCH_CREATE_SUCCESS'
export const PERFORM_CALL_POST_WATCH_CREATE_FAILURE: string = 'CONTAINER_WATCH_PERFORM_CALL_POST_WATCH_CREATE_FAILURE'

export const PERFORM_CALL_GET_WATCH_ITEM: string = 'CONTAINER_WATCH_PERFORM_CALL_GET_WATCH_ITEM'
export const PERFORM_CALL_GET_WATCH_ITEM_SUCCESS: string = 'CONTAINER_WATCH_PERFORM_CALL_GET_WATCH_ITEM_SUCCESS'
export const PERFORM_CALL_GET_WATCH_ITEM_FAILURE: string = 'CONTAINER_WATCH_PERFORM_CALL_GET_WATCH_ITEM_FAILURE'

export const PERFORM_CALL_PUT_WATCH_UPDATE: string = 'CONTAINER_WATCH_PERFORM_CALL_PUT_WATCH_UPDATE'
export const PERFORM_CALL_PUT_WATCH_UPDATE_SUCCESS: string = 'CONTAINER_WATCH_PERFORM_CALL_PUT_WATCH_UPDATE_SUCCESS'
export const PERFORM_CALL_PUT_WATCH_UPDATE_FAILURE: string = 'CONTAINER_WATCH_PERFORM_CALL_PUT_WATCH_UPDATE_FAILURE'

export const PERFORM_CALL_DELETE_WATCH_DELETE: string = 'CONTAINER_WATCH_PERFORM_CALL_DELETE_WATCH_DELETE'
export const PERFORM_CALL_DELETE_WATCH_DELETE_SUCCESS: string = 'CONTAINER_WATCH_PERFORM_CALL_DELETE_WATCH_DELETE_SUCCESS'
export const PERFORM_CALL_DELETE_WATCH_DELETE_FAILURE: string = 'CONTAINER_WATCH_PERFORM_CALL_DELETE_WATCH_DELETE_FAILURE'

export const PERFORM_CALL_GET_FILE: string = 'CONTAINER_WATCH_PERFORM_CALL_GET_FILE'
export const PERFORM_CALL_GET_FILE_SUCCESS: string = 'CONTAINER_WATCH_PERFORM_CALL_GET_FILE_SUCCESS'
export const PERFORM_CALL_GET_FILE_FAILURE: string = 'CONTAINER_WATCH_PERFORM_CALL_GET_FILE_FAILURE'

export const PERFORM_CALL_POST_FILE_UPLOAD: string = 'CONTAINER_WATCH_PERFORM_CALL_POST_FILE_UPLOAD'
export const PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS: string = 'CONTAINER_WATCH_PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS'
export const PERFORM_CALL_POST_FILE_UPLOAD_FAILURE: string = 'CONTAINER_WATCH_PERFORM_CALL_POST_FILE_UPLOAD_FAILURE'

export const PERFORM_CALL_POST_FILE_LIST_UPLOAD: string = 'CONTAINER_WATCH_PERFORM_CALL_POST_FILE_LIST_UPLOAD'
export const PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS: string = 'CONTAINER_WATCH_PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS'
export const PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE: string = 'CONTAINER_WATCH_PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE'

export const PERFORM_CALL_GET_FILE_INFO: string = 'CONTAINER_WATCH_PERFORM_CALL_GET_FILE_INFO'
export const PERFORM_CALL_GET_FILE_INFO_SUCCESS: string = 'CONTAINER_WATCH_PERFORM_CALL_GET_FILE_INFO_SUCCESS'
export const PERFORM_CALL_GET_FILE_INFO_FAILURE: string = 'CONTAINER_WATCH_PERFORM_CALL_GET_FILE_INFO_FAILURE'

export const PERFORM_CALL_PUT_FILE_UPDATE: string = 'CONTAINER_WATCH_PERFORM_CALL_PUT_FILE_UPDATE'
export const PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS: string = 'CONTAINER_WATCH_PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS'
export const PERFORM_CALL_PUT_FILE_UPDATE_FAILURE: string = 'CONTAINER_WATCH_PERFORM_CALL_PUT_FILE_UPDATE_FAILURE'

export const PERFORM_CALL_DELETE_FILE_DELETE: string = 'CONTAINER_WATCH_PERFORM_CALL_DELETE_FILE_DELETE'
export const PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS: string = 'CONTAINER_WATCH_PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS'
export const PERFORM_CALL_DELETE_FILE_DELETE_FAILURE: string = 'CONTAINER_WATCH_PERFORM_CALL_DELETE_FILE_DELETE_FAILURE'

export const PERFORM_CONTAINER_INIT: string = 'CONTAINER_WATCH_PERFORM_CONTAINER_INIT'

export type PERFORM_INPUT_NEW_WATCH_ROW_PAYLOAD = { inputNewWatchRow: Models.IWatchOnChangeNewRowData | null }
export const performInputNewWatchRow = (inputNewWatchRow: Models.IWatchOnChangeNewRowData | null): Models.IAction<PERFORM_INPUT_NEW_WATCH_ROW_PAYLOAD> => ({
    type: PERFORM_INPUT_NEW_WATCH_ROW,
    payload: {
        inputNewWatchRow: inputNewWatchRow,
    },
})

export type PERFORM_INPUT_FILE_LIST_FOR_UPLOAD_PAYLOAD = { inputFileListForUpload: Models.IFileListForUpload | null }
export const performInputFileListForUpload = (inputFileListForUpload: Models.IFileListForUpload | null): Models.IAction<PERFORM_INPUT_FILE_LIST_FOR_UPLOAD_PAYLOAD> => ({
    type: PERFORM_INPUT_FILE_LIST_FOR_UPLOAD,
    payload: {
        inputFileListForUpload: inputFileListForUpload,
    },
})

export type PERFORM_INPUT_UPLOADED_FILE_LIST_PAYLOAD = {inputUploadedFileList: Models.IUploadedFileListData | null }
export const performInputUploadedFileList = (inputUploadedFileList: Models.IUploadedFileListData | null): Models.IAction<PERFORM_INPUT_UPLOADED_FILE_LIST_PAYLOAD> => ({
    type: PERFORM_INPUT_UPLOADED_FILE_LIST,
    payload: {
        inputUploadedFileList: inputUploadedFileList,
    },
})

export type PERFORM_INPUT_WATCH_ROW_PAYLOAD = { inputWatchRow: Models.IWatchOnChangeData | null }
export const performInputWatchRow = (inputWatchRow: Models.IWatchOnChangeData | null): Models.IAction<PERFORM_INPUT_WATCH_ROW_PAYLOAD> => ({
    type: PERFORM_INPUT_WATCH_ROW,
    payload: {
        inputWatchRow: inputWatchRow,
    },
})

export type PERFORM_WATCH_TOTAL_DATA_PAYLOAD = { newWatchTotalData: Service.IWatchListResponse | null }
export const performWatchTotalData = (newWatchTotalData: Service.IWatchListResponse | null): Models.IAction<PERFORM_WATCH_TOTAL_DATA_PAYLOAD> => ({
    type: PERFORM_WATCH_TOTAL_DATA,
    payload: {
        newWatchTotalData: newWatchTotalData,
    },
})

export type PERFORM_WATCH_TOTAL_DATA_CREATE_PAYLOAD = { newWatchTotalDataCreate: Service.IWatchListResponseItem | null }
export const performWatchTotalDataCreate = (newWatchTotalDataCreate: Service.IWatchListResponseItem | null): Models.IAction<PERFORM_WATCH_TOTAL_DATA_CREATE_PAYLOAD> => ({
    type: PERFORM_WATCH_TOTAL_DATA_CREATE,
    payload: {
        newWatchTotalDataCreate: newWatchTotalDataCreate,
    },
})

export type PERFORM_WATCH_TOTAL_DATA_UPDATE_PAYLOAD = { newWatchTotalDataUpdate: Service.IWatchListResponseItem | null }
export const performWatchTotalDataUpdate = (newWatchTotalDataUpdate: Service.IWatchListResponseItem | null): Models.IAction<PERFORM_WATCH_TOTAL_DATA_UPDATE_PAYLOAD> => ({
    type: PERFORM_WATCH_TOTAL_DATA_UPDATE,
    payload: {
        newWatchTotalDataUpdate: newWatchTotalDataUpdate,
    },
})

export type PERFORM_WATCH_TOTAL_DATA_DELETE_PAYLOAD = { newWatchTotalDataDelete: Service.IWatchListResponseItem | null }
export const performWatchTotalDataDelete = (newWatchTotalDataDelete: Service.IWatchListResponseItem | null): Models.IAction<PERFORM_WATCH_TOTAL_DATA_DELETE_PAYLOAD> => ({
    type: PERFORM_WATCH_TOTAL_DATA_DELETE,
    payload: {
        newWatchTotalDataDelete: newWatchTotalDataDelete,
    },
})

export type PERFORM_CALL_GET_WATCH_LIST_PAYLOAD = {}
export const callGetWatchList = (): Models.IAction<PERFORM_CALL_GET_WATCH_LIST_PAYLOAD> => ({
    type: PERFORM_CALL_GET_WATCH_LIST,
    payload: {},
})

export type PERFORM_CALL_GET_WATCH_LIST_SUCCESS_PAYLOAD = { data: Service.IWatchListResponse }
export const callGetWatchListSuccess = (data: Service.IWatchListResponse): Models.IAction<PERFORM_CALL_GET_WATCH_LIST_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_WATCH_LIST_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_WATCH_LIST_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetWatchListFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_WATCH_LIST_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_WATCH_LIST_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_POST_WATCH_CREATE_PAYLOAD = {}
export const callPostWatchCreate = (): Models.IAction<PERFORM_CALL_POST_WATCH_CREATE_PAYLOAD> => ({
    type: PERFORM_CALL_POST_WATCH_CREATE,
    payload: {},
})

export type PERFORM_CALL_POST_WATCH_CREATE_SUCCESS_PAYLOAD = { data: Service.IWatchListResponseItem }
export const callPostWatchCreateSuccess = (data: Service.IWatchListResponseItem): Models.IAction<PERFORM_CALL_POST_WATCH_CREATE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_POST_WATCH_CREATE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_POST_WATCH_CREATE_FAILURE_PAYLOAD = { error: Service.IError }
export const callPostWatchCreateFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_POST_WATCH_CREATE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_POST_WATCH_CREATE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_GET_WATCH_ITEM_PAYLOAD = {}
export const callGetWatchItem = (): Models.IAction<PERFORM_CALL_GET_WATCH_ITEM_PAYLOAD> => ({
    type: PERFORM_CALL_GET_WATCH_ITEM,
    payload: {},
})

export type PERFORM_CALL_GET_WATCH_ITEM_SUCCESS_PAYLOAD = { data: Service.IWatchListResponseItem }
export const callGetWatchItemSuccess = (data: Service.IWatchListResponseItem): Models.IAction<PERFORM_CALL_GET_WATCH_ITEM_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_WATCH_ITEM_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_WATCH_ITEM_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetWatchItemFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_WATCH_ITEM_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_WATCH_ITEM_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_PUT_WATCH_UPDATE_PAYLOAD = {}
export const callPutWatchUpdate = (): Models.IAction<PERFORM_CALL_PUT_WATCH_UPDATE_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_WATCH_UPDATE,
    payload: {},
})

export type PERFORM_CALL_PUT_WATCH_UPDATE_SUCCESS_PAYLOAD = { data: Service.IWatchListResponseItem }
export const callPutWatchUpdateSuccess = (data: Service.IWatchListResponseItem): Models.IAction<PERFORM_CALL_PUT_WATCH_UPDATE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_WATCH_UPDATE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_PUT_WATCH_UPDATE_FAILURE_PAYLOAD = { error: Service.IError }
export const callPutWatchUpdateFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_PUT_WATCH_UPDATE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_WATCH_UPDATE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_DELETE_WATCH_DELETE_PAYLOAD = {}
export const callDeleteWatchDelete = (): Models.IAction<PERFORM_CALL_DELETE_WATCH_DELETE_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_WATCH_DELETE,
    payload: {},
})

export type PERFORM_CALL_DELETE_WATCH_DELETE_SUCCESS_PAYLOAD = { data: Service.IWatchListResponseItem }
export const callDeleteWatchDeleteSuccess = (data: Service.IWatchListResponseItem): Models.IAction<PERFORM_CALL_DELETE_WATCH_DELETE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_WATCH_DELETE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_DELETE_WATCH_DELETE_FAILURE_PAYLOAD = { error: Service.IError }
export const callDeleteWatchDeleteFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_DELETE_WATCH_DELETE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_WATCH_DELETE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_GET_FILE_PAYLOAD = {}
export const callGetFile = (): Models.IAction<PERFORM_CALL_GET_FILE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_FILE,
    payload: {},
})

export type PERFORM_CALL_GET_FILE_SUCCESS_PAYLOAD = { file: any }
export const callGetFileSuccess = (file: any): Models.IAction<PERFORM_CALL_GET_FILE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_FILE_SUCCESS,
    payload: {
        file: file,
    },
})

export type PERFORM_CALL_GET_FILE_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetFileFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_FILE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_FILE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_POST_FILE_UPLOAD_PAYLOAD = {}
export const callPostFileUpload = (): Models.IAction<PERFORM_CALL_POST_FILE_UPLOAD_PAYLOAD> => ({
    type: PERFORM_CALL_POST_FILE_UPLOAD,
    payload: {},
})

export type PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS_PAYLOAD = { fileItem: Service.IFileInfoResponse }
export const callPostFileUploadSuccess = (fileItem: Service.IFileInfoResponse): Models.IAction<PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS,
    payload: {
        fileItem: fileItem,
    },
})

export type PERFORM_CALL_POST_FILE_UPLOAD_FAILURE_PAYLOAD = { error: Service.IError }
export const callPostFileUploadFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_POST_FILE_UPLOAD_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_POST_FILE_UPLOAD_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_POST_FILE_LIST_UPLOAD_PAYLOAD = {}
export const callPostFileListUpload = (): Models.IAction<PERFORM_CALL_POST_FILE_LIST_UPLOAD_PAYLOAD> => ({
    type: PERFORM_CALL_POST_FILE_LIST_UPLOAD,
    payload: {},
})

export type PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS_PAYLOAD = { fileListUploaded: Models.IUploadedFileListData }
export const callPostFileListUploadSuccess = (fileListUploaded: Models.IUploadedFileListData): Models.IAction<PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS,
    payload: {
        fileListUploaded: fileListUploaded,
    },
})

export type PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE_PAYLOAD = { error: Service.IError }
export const callPostFileListUploadFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_GET_FILE_INFO_PAYLOAD = {}
export const callGetFileInfo = (): Models.IAction<PERFORM_CALL_GET_FILE_INFO_PAYLOAD> => ({
    type: PERFORM_CALL_GET_FILE_INFO,
    payload: {},
})

export type PERFORM_CALL_GET_FILE_INFO_SUCCESS_PAYLOAD = { fileItem: Service.IFileInfoResponse }
export const callGetFileInfoSuccess = (fileItem: Service.IFileInfoResponse): Models.IAction<PERFORM_CALL_GET_FILE_INFO_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_FILE_INFO_SUCCESS,
    payload: {
        fileItem: fileItem,
    },
})

export type PERFORM_CALL_GET_FILE_INFO_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetFileInfoFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_FILE_INFO_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_FILE_INFO_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_PUT_FILE_UPDATE_PAYLOAD = {}
export const callPutFileUpdate = (): Models.IAction<PERFORM_CALL_PUT_FILE_UPDATE_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_FILE_UPDATE,
    payload: {},
})

export type PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS_PAYLOAD = { fileItem: Service.IFileInfoResponse }
export const callPutFileUpdateSuccess = (fileItem: Service.IFileInfoResponse): Models.IAction<PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS,
    payload: {
        fileItem: fileItem,
    },
})

export type PERFORM_CALL_PUT_FILE_UPDATE_FAILURE_PAYLOAD = { error: Service.IError }
export const callPutFileUpdateFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_PUT_FILE_UPDATE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_FILE_UPDATE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_DELETE_FILE_DELETE_PAYLOAD = {}
export const callDeleteFileDelete = (): Models.IAction<PERFORM_CALL_DELETE_FILE_DELETE_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_FILE_DELETE,
    payload: {},
})

export type PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS_PAYLOAD = { fileItem: Service.IFileInfoResponse }
export const callDeleteFileDeleteSuccess = (fileItem: Service.IFileInfoResponse): Models.IAction<PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS,
    payload: {
        fileItem: fileItem,
    },
})

export type PERFORM_CALL_DELETE_FILE_DELETE_FAILURE_PAYLOAD = { error: Service.IError }
export const callDeleteFileDeleteFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_DELETE_FILE_DELETE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_FILE_DELETE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CONTAINER_INIT_PAYLOAD = { /** TYPING */ }
export const performContainerInit = (): Models.IAction<PERFORM_CONTAINER_INIT_PAYLOAD> => ({
    type: PERFORM_CONTAINER_INIT,
    payload: { /** DATA WHILE INITIAL */ },
})
