/**
 * Actions of Goal container.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

export const PERFORM_INPUT_NEW_GOAL_ROW: string = 'CONTAINER_GOAL_PERFORM_INPUT_NEW_GOAL_ROW'

export const PERFORM_INPUT_FILE_LIST_FOR_UPLOAD: string = 'CONTAINER_GOAL_PERFORM_INPUT_FILE_LIST_FOR_UPLOAD'
export const PERFORM_INPUT_UPLOADED_FILE_LIST: string = 'CONTAINER_GOAL_PERFORM_INPUT_UPLOADED_FILE_LIST'

export const PERFORM_INPUT_GOAL_ROW: string = 'CONTAINER_GOAL_PERFORM_INPUT_GOAL_ROW'

export const PERFORM_GOAL_TOTAL_DATA: string = 'CONTAINER_GOAL_PERFORM_GOAL_TOTAL_DATA'
export const PERFORM_GOAL_TOTAL_DATA_CREATE: string = 'CONTAINER_GOAL_PERFORM_GOAL_TOTAL_DATA_CREATE'
export const PERFORM_GOAL_TOTAL_DATA_UPDATE: string = 'CONTAINER_GOAL_PERFORM_GOAL_TOTAL_DATA_UPDATE'
export const PERFORM_GOAL_TOTAL_DATA_DELETE: string = 'CONTAINER_GOAL_PERFORM_GOAL_TOTAL_DATA_DELETE'

export const PERFORM_CALL_GET_GOAL_LIST: string = 'CONTAINER_GOAL_PERFORM_CALL_GET_GOAL_LIST'
export const PERFORM_CALL_GET_GOAL_LIST_SUCCESS: string = 'CONTAINER_GOAL_PERFORM_CALL_GET_GOAL_LIST_SUCCESS'
export const PERFORM_CALL_GET_GOAL_LIST_FAILURE: string = 'CONTAINER_GOAL_PERFORM_CALL_GET_GOAL_LIST_FAILURE'

export const PERFORM_CALL_POST_GOAL_CREATE: string = 'CONTAINER_GOAL_PERFORM_CALL_POST_GOAL_CREATE'
export const PERFORM_CALL_POST_GOAL_CREATE_SUCCESS: string = 'CONTAINER_GOAL_PERFORM_CALL_POST_GOAL_CREATE_SUCCESS'
export const PERFORM_CALL_POST_GOAL_CREATE_FAILURE: string = 'CONTAINER_GOAL_PERFORM_CALL_POST_GOAL_CREATE_FAILURE'

export const PERFORM_CALL_GET_GOAL_ITEM: string = 'CONTAINER_GOAL_PERFORM_CALL_GET_GOAL_ITEM'
export const PERFORM_CALL_GET_GOAL_ITEM_SUCCESS: string = 'CONTAINER_GOAL_PERFORM_CALL_GET_GOAL_ITEM_SUCCESS'
export const PERFORM_CALL_GET_GOAL_ITEM_FAILURE: string = 'CONTAINER_GOAL_PERFORM_CALL_GET_GOAL_ITEM_FAILURE'

export const PERFORM_CALL_PUT_GOAL_UPDATE: string = 'CONTAINER_GOAL_PERFORM_CALL_PUT_GOAL_UPDATE'
export const PERFORM_CALL_PUT_GOAL_UPDATE_SUCCESS: string = 'CONTAINER_GOAL_PERFORM_CALL_PUT_GOAL_UPDATE_SUCCESS'
export const PERFORM_CALL_PUT_GOAL_UPDATE_FAILURE: string = 'CONTAINER_GOAL_PERFORM_CALL_PUT_GOAL_UPDATE_FAILURE'

export const PERFORM_CALL_DELETE_GOAL_DELETE: string = 'CONTAINER_GOAL_PERFORM_CALL_DELETE_GOAL_DELETE'
export const PERFORM_CALL_DELETE_GOAL_DELETE_SUCCESS: string = 'CONTAINER_GOAL_PERFORM_CALL_DELETE_GOAL_DELETE_SUCCESS'
export const PERFORM_CALL_DELETE_GOAL_DELETE_FAILURE: string = 'CONTAINER_GOAL_PERFORM_CALL_DELETE_GOAL_DELETE_FAILURE'

export const PERFORM_CALL_GET_FILE: string = 'CONTAINER_GOAL_PERFORM_CALL_GET_FILE'
export const PERFORM_CALL_GET_FILE_SUCCESS: string = 'CONTAINER_GOAL_PERFORM_CALL_GET_FILE_SUCCESS'
export const PERFORM_CALL_GET_FILE_FAILURE: string = 'CONTAINER_GOAL_PERFORM_CALL_GET_FILE_FAILURE'

export const PERFORM_CALL_POST_FILE_UPLOAD: string = 'CONTAINER_GOAL_PERFORM_CALL_POST_FILE_UPLOAD'
export const PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS: string = 'CONTAINER_GOAL_PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS'
export const PERFORM_CALL_POST_FILE_UPLOAD_FAILURE: string = 'CONTAINER_GOAL_PERFORM_CALL_POST_FILE_UPLOAD_FAILURE'

export const PERFORM_CALL_POST_FILE_LIST_UPLOAD: string = 'CONTAINER_GOAL_PERFORM_CALL_POST_FILE_LIST_UPLOAD'
export const PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS: string = 'CONTAINER_GOAL_PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS'
export const PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE: string = 'CONTAINER_GOAL_PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE'

export const PERFORM_CALL_GET_FILE_INFO: string = 'CONTAINER_GOAL_PERFORM_CALL_GET_FILE_INFO'
export const PERFORM_CALL_GET_FILE_INFO_SUCCESS: string = 'CONTAINER_GOAL_PERFORM_CALL_GET_FILE_INFO_SUCCESS'
export const PERFORM_CALL_GET_FILE_INFO_FAILURE: string = 'CONTAINER_GOAL_PERFORM_CALL_GET_FILE_INFO_FAILURE'

export const PERFORM_CALL_PUT_FILE_UPDATE: string = 'CONTAINER_GOAL_PERFORM_CALL_PUT_FILE_UPDATE'
export const PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS: string = 'CONTAINER_GOAL_PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS'
export const PERFORM_CALL_PUT_FILE_UPDATE_FAILURE: string = 'CONTAINER_GOAL_PERFORM_CALL_PUT_FILE_UPDATE_FAILURE'

export const PERFORM_CALL_DELETE_FILE_DELETE: string = 'CONTAINER_GOAL_PERFORM_CALL_DELETE_FILE_DELETE'
export const PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS: string = 'CONTAINER_GOAL_PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS'
export const PERFORM_CALL_DELETE_FILE_DELETE_FAILURE: string = 'CONTAINER_GOAL_PERFORM_CALL_DELETE_FILE_DELETE_FAILURE'

export const PERFORM_CONTAINER_INIT: string = 'CONTAINER_GOAL_PERFORM_CONTAINER_INIT'

export type PERFORM_INPUT_FILE_LIST_CREATE_ROW_PAYLOAD = { inputNewGoalRow: Models.IGoalOnChangeNewRowData | null }
export const performInputNewGoalRow = (inputNewGoalRow: Models.IGoalOnChangeNewRowData | null): Models.IAction<PERFORM_INPUT_FILE_LIST_CREATE_ROW_PAYLOAD> => ({
    type: PERFORM_INPUT_NEW_GOAL_ROW,
    payload: {
        inputNewGoalRow: inputNewGoalRow,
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

export type PERFORM_INPUT_GOAL_ROW_PAYLOAD = { inputGoalRow: Models.IGoalOnChangeData | null }
export const performInputGoalRow = (inputGoalRow: Models.IGoalOnChangeData | null): Models.IAction<PERFORM_INPUT_GOAL_ROW_PAYLOAD> => ({
    type: PERFORM_INPUT_GOAL_ROW,
    payload: {
        inputGoalRow: inputGoalRow,
    },
})

export type PERFORM_GOAL_TOTAL_DATA_PAYLOAD = { newGoalTotalData: Service.IGoalListResponse | null }
export const performGoalTotalData = (newGoalTotalData: Service.IGoalListResponse | null): Models.IAction<PERFORM_GOAL_TOTAL_DATA_PAYLOAD> => ({
    type: PERFORM_GOAL_TOTAL_DATA,
    payload: {
        newGoalTotalData: newGoalTotalData,
    },
})

export type PERFORM_GOAL_TOTAL_DATA_CREATE_PAYLOAD = { newGoalTotalDataCreate: Service.IGoalListResponseItem | null }
export const performGoalTotalDataCreate = (newGoalTotalDataCreate: Service.IGoalListResponseItem | null): Models.IAction<PERFORM_GOAL_TOTAL_DATA_CREATE_PAYLOAD> => ({
    type: PERFORM_GOAL_TOTAL_DATA_CREATE,
    payload: {
        newGoalTotalDataCreate: newGoalTotalDataCreate,
    },
})

export type PERFORM_GOAL_TOTAL_DATA_UPDATE_PAYLOAD = { newGoalTotalDataUpdate: Service.IGoalListResponseItem | null }
export const performGoalTotalDataUpdate = (newGoalTotalDataUpdate: Service.IGoalListResponseItem | null): Models.IAction<PERFORM_GOAL_TOTAL_DATA_UPDATE_PAYLOAD> => ({
    type: PERFORM_GOAL_TOTAL_DATA_UPDATE,
    payload: {
        newGoalTotalDataUpdate: newGoalTotalDataUpdate,
    },
})

export type PERFORM_GOAL_TOTAL_DATA_DELETE_PAYLOAD = { newGoalTotalDataDelete: Service.IGoalListResponseItem | null }
export const performGoalTotalDataDelete = (newGoalTotalDataDelete: Service.IGoalListResponseItem | null): Models.IAction<PERFORM_GOAL_TOTAL_DATA_DELETE_PAYLOAD> => ({
    type: PERFORM_GOAL_TOTAL_DATA_DELETE,
    payload: {
        newGoalTotalDataDelete: newGoalTotalDataDelete,
    },
})

export type PERFORM_CALL_GET_GOAL_LIST_PAYLOAD = {}
export const callGetGoalList = (): Models.IAction<PERFORM_CALL_GET_GOAL_LIST_PAYLOAD> => ({
    type: PERFORM_CALL_GET_GOAL_LIST,
    payload: {},
})

export type PERFORM_CALL_GET_GOAL_LIST_SUCCESS_PAYLOAD = { data: Service.IGoalListResponse }
export const callGetGoalListSuccess = (data: Service.IGoalListResponse): Models.IAction<PERFORM_CALL_GET_GOAL_LIST_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_GOAL_LIST_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_GOAL_LIST_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetGoalListFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_GOAL_LIST_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_GOAL_LIST_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_POST_GOAL_CREATE_PAYLOAD = {}
export const callPostGoalCreate = (): Models.IAction<PERFORM_CALL_POST_GOAL_CREATE_PAYLOAD> => ({
    type: PERFORM_CALL_POST_GOAL_CREATE,
    payload: {},
})

export type PERFORM_CALL_POST_GOAL_CREATE_SUCCESS_PAYLOAD = { data: Service.IGoalListResponseItem }
export const callPostGoalCreateSuccess = (data: Service.IGoalListResponseItem): Models.IAction<PERFORM_CALL_POST_GOAL_CREATE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_POST_GOAL_CREATE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_POST_GOAL_CREATE_FAILURE_PAYLOAD = { error: Service.IError }
export const callPostGoalCreateFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_POST_GOAL_CREATE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_POST_GOAL_CREATE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_GET_GOAL_ITEM_PAYLOAD = {}
export const callGetGoalItem = (): Models.IAction<PERFORM_CALL_GET_GOAL_ITEM_PAYLOAD> => ({
    type: PERFORM_CALL_GET_GOAL_ITEM,
    payload: {},
})

export type PERFORM_CALL_GET_GOAL_ITEM_SUCCESS_PAYLOAD = { data: Service.IGoalListResponseItem }
export const callGetGoalItemSuccess = (data: Service.IGoalListResponseItem): Models.IAction<PERFORM_CALL_GET_GOAL_ITEM_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_GOAL_ITEM_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_GOAL_ITEM_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetGoalItemFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_GOAL_ITEM_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_GOAL_ITEM_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_PUT_GOAL_UPDATE_PAYLOAD = {}
export const callPutGoalUpdate = (): Models.IAction<PERFORM_CALL_PUT_GOAL_UPDATE_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_GOAL_UPDATE,
    payload: {},
})

export type PERFORM_CALL_PUT_GOAL_UPDATE_SUCCESS_PAYLOAD = { data: Service.IGoalListResponseItem }
export const callPutGoalUpdateSuccess = (data: Service.IGoalListResponseItem): Models.IAction<PERFORM_CALL_PUT_GOAL_UPDATE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_GOAL_UPDATE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_PUT_GOAL_UPDATE_FAILURE_PAYLOAD = { error: Service.IError }
export const callPutGoalUpdateFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_PUT_GOAL_UPDATE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_GOAL_UPDATE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_DELETE_GOAL_DELETE_PAYLOAD = {}
export const callDeleteGoalDelete = (): Models.IAction<PERFORM_CALL_DELETE_GOAL_DELETE_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_GOAL_DELETE,
    payload: {},
})

export type PERFORM_CALL_DELETE_GOAL_DELETE_SUCCESS_PAYLOAD = { data: Service.IGoalListResponseItem }
export const callDeleteGoalDeleteSuccess = (data: Service.IGoalListResponseItem): Models.IAction<PERFORM_CALL_DELETE_GOAL_DELETE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_GOAL_DELETE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_DELETE_GOAL_DELETE_FAILURE_PAYLOAD = { error: Service.IError }
export const callDeleteGoalDeleteFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_DELETE_GOAL_DELETE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_GOAL_DELETE_FAILURE,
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
