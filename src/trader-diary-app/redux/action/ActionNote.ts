/**
 * Actions of Note container.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

export const PERFORM_INPUT_NEW_NOTE_ROW: string = 'CONTAINER_NOTE_PERFORM_INPUT_NEW_NOTE_ROW'

export const PERFORM_INPUT_FILE_LIST_FOR_UPLOAD: string = 'CONTAINER_NOTE_PERFORM_INPUT_FILE_LIST_FOR_UPLOAD'
export const PERFORM_INPUT_UPLOADED_FILE_LIST: string = 'CONTAINER_NOTE_PERFORM_INPUT_UPLOADED_FILE_LIST'

export const PERFORM_INPUT_NOTE_ROW: string = 'CONTAINER_NOTE_PERFORM_INPUT_NOTE_ROW'

export const PERFORM_NOTE_TOTAL_DATA: string = 'CONTAINER_NOTE_PERFORM_NOTE_TOTAL_DATA'
export const PERFORM_NOTE_TOTAL_DATA_CREATE: string = 'CONTAINER_NOTE_PERFORM_NOTE_TOTAL_DATA_CREATE'
export const PERFORM_NOTE_TOTAL_DATA_UPDATE: string = 'CONTAINER_NOTE_PERFORM_NOTE_TOTAL_DATA_UPDATE'
export const PERFORM_NOTE_TOTAL_DATA_DELETE: string = 'CONTAINER_NOTE_PERFORM_NOTE_TOTAL_DATA_DELETE'

export const PERFORM_CALL_GET_NOTE_LIST: string = 'CONTAINER_NOTE_PERFORM_CALL_GET_NOTE_LIST'
export const PERFORM_CALL_GET_NOTE_LIST_SUCCESS: string = 'CONTAINER_NOTE_PERFORM_CALL_GET_NOTE_LIST_SUCCESS'
export const PERFORM_CALL_GET_NOTE_LIST_FAILURE: string = 'CONTAINER_NOTE_PERFORM_CALL_GET_NOTE_LIST_FAILURE'

export const PERFORM_CALL_POST_NOTE_CREATE: string = 'CONTAINER_NOTE_PERFORM_CALL_POST_NOTE_CREATE'
export const PERFORM_CALL_POST_NOTE_CREATE_SUCCESS: string = 'CONTAINER_NOTE_PERFORM_CALL_POST_NOTE_CREATE_SUCCESS'
export const PERFORM_CALL_POST_NOTE_CREATE_FAILURE: string = 'CONTAINER_NOTE_PERFORM_CALL_POST_NOTE_CREATE_FAILURE'

export const PERFORM_CALL_GET_NOTE_ITEM: string = 'CONTAINER_NOTE_PERFORM_CALL_GET_NOTE_ITEM'
export const PERFORM_CALL_GET_NOTE_ITEM_SUCCESS: string = 'CONTAINER_NOTE_PERFORM_CALL_GET_NOTE_ITEM_SUCCESS'
export const PERFORM_CALL_GET_NOTE_ITEM_FAILURE: string = 'CONTAINER_NOTE_PERFORM_CALL_GET_NOTE_ITEM_FAILURE'

export const PERFORM_CALL_PUT_NOTE_UPDATE: string = 'CONTAINER_NOTE_PERFORM_CALL_PUT_NOTE_UPDATE'
export const PERFORM_CALL_PUT_NOTE_UPDATE_SUCCESS: string = 'CONTAINER_NOTE_PERFORM_CALL_PUT_NOTE_UPDATE_SUCCESS'
export const PERFORM_CALL_PUT_NOTE_UPDATE_FAILURE: string = 'CONTAINER_NOTE_PERFORM_CALL_PUT_NOTE_UPDATE_FAILURE'

export const PERFORM_CALL_DELETE_NOTE_DELETE: string = 'CONTAINER_NOTE_PERFORM_CALL_DELETE_NOTE_DELETE'
export const PERFORM_CALL_DELETE_NOTE_DELETE_SUCCESS: string = 'CONTAINER_NOTE_PERFORM_CALL_DELETE_NOTE_DELETE_SUCCESS'
export const PERFORM_CALL_DELETE_NOTE_DELETE_FAILURE: string = 'CONTAINER_NOTE_PERFORM_CALL_DELETE_NOTE_DELETE_FAILURE'

export const PERFORM_CALL_GET_FILE: string = 'CONTAINER_NOTE_PERFORM_CALL_GET_FILE'
export const PERFORM_CALL_GET_FILE_SUCCESS: string = 'CONTAINER_NOTE_PERFORM_CALL_GET_FILE_SUCCESS'
export const PERFORM_CALL_GET_FILE_FAILURE: string = 'CONTAINER_NOTE_PERFORM_CALL_GET_FILE_FAILURE'

export const PERFORM_CALL_POST_FILE_UPLOAD: string = 'CONTAINER_NOTE_PERFORM_CALL_POST_FILE_UPLOAD'
export const PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS: string = 'CONTAINER_NOTE_PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS'
export const PERFORM_CALL_POST_FILE_UPLOAD_FAILURE: string = 'CONTAINER_NOTE_PERFORM_CALL_POST_FILE_UPLOAD_FAILURE'

export const PERFORM_CALL_POST_FILE_LIST_UPLOAD: string = 'CONTAINER_NOTE_PERFORM_CALL_POST_FILE_LIST_UPLOAD'
export const PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS: string = 'CONTAINER_NOTE_PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS'
export const PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE: string = 'CONTAINER_NOTE_PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE'

export const PERFORM_CALL_GET_FILE_INFO: string = 'CONTAINER_NOTE_PERFORM_CALL_GET_FILE_INFO'
export const PERFORM_CALL_GET_FILE_INFO_SUCCESS: string = 'CONTAINER_NOTE_PERFORM_CALL_GET_FILE_INFO_SUCCESS'
export const PERFORM_CALL_GET_FILE_INFO_FAILURE: string = 'CONTAINER_NOTE_PERFORM_CALL_GET_FILE_INFO_FAILURE'

export const PERFORM_CALL_PUT_FILE_UPDATE: string = 'CONTAINER_NOTE_PERFORM_CALL_PUT_FILE_UPDATE'
export const PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS: string = 'CONTAINER_NOTE_PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS'
export const PERFORM_CALL_PUT_FILE_UPDATE_FAILURE: string = 'CONTAINER_NOTE_PERFORM_CALL_PUT_FILE_UPDATE_FAILURE'

export const PERFORM_CALL_DELETE_FILE_DELETE: string = 'CONTAINER_NOTE_PERFORM_CALL_DELETE_FILE_DELETE'
export const PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS: string = 'CONTAINER_NOTE_PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS'
export const PERFORM_CALL_DELETE_FILE_DELETE_FAILURE: string = 'CONTAINER_NOTE_PERFORM_CALL_DELETE_FILE_DELETE_FAILURE'

export const PERFORM_CONTAINER_INIT: string = 'CONTAINER_NOTE_PERFORM_CONTAINER_INIT'

export type PERFORM_INPUT_NEW_NOTE_ROW_PAYLOAD = { inputNewNoteRow: Models.INoteOnChangeNewRowData | null }
export const performInputNewNoteRow = (inputNewNoteRow: Models.INoteOnChangeNewRowData | null): Models.IAction<PERFORM_INPUT_NEW_NOTE_ROW_PAYLOAD> => ({
    type: PERFORM_INPUT_NEW_NOTE_ROW,
    payload: {
        inputNewNoteRow: inputNewNoteRow,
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

export type PERFORM_INPUT_NOTE_ROW_PAYLOAD = { data: Models.INoteOnChangeData | null }
export const performInputNoteRow = (data: Models.INoteOnChangeData | null): Models.IAction<PERFORM_INPUT_NOTE_ROW_PAYLOAD> => ({
    type: PERFORM_INPUT_NOTE_ROW,
    payload: {
        data: data,
    },
})

export type PERFORM_NOTE_TOTAL_DATA_PAYLOAD = { newNoteTotalData: Service.INoteListResponse | null }
export const performNoteTotalData = (newNoteTotalData: Service.INoteListResponse | null): Models.IAction<PERFORM_NOTE_TOTAL_DATA_PAYLOAD> => ({
    type: PERFORM_NOTE_TOTAL_DATA,
    payload: {
        newNoteTotalData: newNoteTotalData,
    },
})

export type PERFORM_NOTE_TOTAL_DATA_CREATE_PAYLOAD = { newNoteTotalDataCreate: Service.INoteListResponseItem | null }
export const performNoteTotalDataCreate = (newNoteTotalDataCreate: Service.INoteListResponseItem | null): Models.IAction<PERFORM_NOTE_TOTAL_DATA_CREATE_PAYLOAD> => ({
    type: PERFORM_NOTE_TOTAL_DATA_CREATE,
    payload: {
        newNoteTotalDataCreate: newNoteTotalDataCreate,
    },
})

export type PERFORM_NOTE_TOTAL_DATA_UPDATE_PAYLOAD = { newNoteTotalDataUpdate: Service.INoteListResponseItem | null }
export const performNoteTotalDataUpdate = (newNoteTotalDataUpdate: Service.INoteListResponseItem | null): Models.IAction<PERFORM_NOTE_TOTAL_DATA_UPDATE_PAYLOAD> => ({
    type: PERFORM_NOTE_TOTAL_DATA_UPDATE,
    payload: {
        newNoteTotalDataUpdate: newNoteTotalDataUpdate,
    },
})

export type PERFORM_NOTE_TOTAL_DATA_DELETE_PAYLOAD = { newNoteTotalDataDelete: Service.INoteListResponseItem | null }
export const performNoteTotalDataDelete = (newNoteTotalDataDelete: Service.INoteListResponseItem | null): Models.IAction<PERFORM_NOTE_TOTAL_DATA_DELETE_PAYLOAD> => ({
    type: PERFORM_NOTE_TOTAL_DATA_DELETE,
    payload: {
        newNoteTotalDataDelete: newNoteTotalDataDelete,
    },
})

export type PERFORM_CALL_GET_NOTE_LIST_PAYLOAD = {}
export const callGetNoteList = (): Models.IAction<PERFORM_CALL_GET_NOTE_LIST_PAYLOAD> => ({
    type: PERFORM_CALL_GET_NOTE_LIST,
    payload: {},
})

export type PERFORM_CALL_GET_NOTE_LIST_SUCCESS_PAYLOAD = { data: Service.INoteListResponse }
export const callGetNoteListSuccess = (data: Service.INoteListResponse): Models.IAction<PERFORM_CALL_GET_NOTE_LIST_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_NOTE_LIST_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_NOTE_LIST_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetNoteListFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_NOTE_LIST_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_NOTE_LIST_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_POST_NOTE_CREATE_PAYLOAD = {}
export const callPostNoteCreate = (): Models.IAction<PERFORM_CALL_POST_NOTE_CREATE_PAYLOAD> => ({
    type: PERFORM_CALL_POST_NOTE_CREATE,
    payload: {},
})

export type PERFORM_CALL_POST_NOTE_CREATE_SUCCESS_PAYLOAD = { data: Service.INoteListResponseItem }
export const callPostNoteCreateSuccess = (data: Service.INoteListResponseItem): Models.IAction<PERFORM_CALL_POST_NOTE_CREATE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_POST_NOTE_CREATE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_POST_NOTE_CREATE_FAILURE_PAYLOAD = { error: Service.IError }
export const callPostNoteCreateFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_POST_NOTE_CREATE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_POST_NOTE_CREATE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_GET_NOTE_ITEM_PAYLOAD = {}
export const callGetNoteItem = (): Models.IAction<PERFORM_CALL_GET_NOTE_ITEM_PAYLOAD> => ({
    type: PERFORM_CALL_GET_NOTE_ITEM,
    payload: {},
})

export type PERFORM_CALL_GET_NOTE_ITEM_SUCCESS_PAYLOAD = { data: Service.INoteListResponseItem }
export const callGetNoteItemSuccess = (data: Service.INoteListResponseItem): Models.IAction<PERFORM_CALL_GET_NOTE_ITEM_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_NOTE_ITEM_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_NOTE_ITEM_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetNoteItemFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_NOTE_ITEM_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_NOTE_ITEM_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_PUT_NOTE_UPDATE_PAYLOAD = {}
export const callPutNoteUpdate = (): Models.IAction<PERFORM_CALL_PUT_NOTE_UPDATE_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_NOTE_UPDATE,
    payload: {},
})

export type PERFORM_CALL_PUT_NOTE_UPDATE_SUCCESS_PAYLOAD = { data: Service.INoteListResponseItem }
export const callPutNoteUpdateSuccess = (data: Service.INoteListResponseItem): Models.IAction<PERFORM_CALL_PUT_NOTE_UPDATE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_NOTE_UPDATE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_PUT_NOTE_UPDATE_FAILURE_PAYLOAD = { error: Service.IError }
export const callPutNoteUpdateFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_PUT_NOTE_UPDATE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_NOTE_UPDATE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_DELETE_NOTE_DELETE_PAYLOAD = {}
export const callDeleteNoteDelete = (): Models.IAction<PERFORM_CALL_DELETE_NOTE_DELETE_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_NOTE_DELETE,
    payload: {},
})

export type PERFORM_CALL_DELETE_NOTE_DELETE_SUCCESS_PAYLOAD = { data: Service.INoteListResponseItem }
export const callDeleteNoteDeleteSuccess = (data: Service.INoteListResponseItem): Models.IAction<PERFORM_CALL_DELETE_NOTE_DELETE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_NOTE_DELETE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_DELETE_NOTE_DELETE_FAILURE_PAYLOAD = { error: Service.IError }
export const callDeleteNoteDeleteFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_DELETE_NOTE_DELETE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_NOTE_DELETE_FAILURE,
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
