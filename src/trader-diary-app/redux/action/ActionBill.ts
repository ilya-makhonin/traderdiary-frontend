/**
 * Actions of Bill container.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

export const PERFORM_INPUT_NEW_POSITION_ROW: string = 'CONTAINER_BILL_PERFORM_INPUT_NEW_POSITION_ROW'
export const PERFORM_INPUT_FILE_LIST_FOR_UPLOAD: string = 'CONTAINER_BILL_PERFORM_INPUT_FILE_LIST_FOR_UPLOAD'
export const PERFORM_INPUT_UPLOADED_FILE_LIST: string = 'CONTAINER_BILL_PERFORM_INPUT_UPLOADED_FILE_LIST'
export const PERFORM_INPUT_POSITION_ROW: string = 'CONTAINER_BILL_PERFORM_INPUT_POSITION_ROW'

export const PERFORM_INPUT_NEW_EXCHANGE_ROW: string = 'CONTAINER_BILL_PERFORM_INPUT_NEW_EXCHANGE_ROW'
export const PERFORM_INPUT_EXCHANGE_ROW: string = 'CONTAINER_BILL_PERFORM_INPUT_EXCHANGE_ROW'

export const PERFORM_POSITION_TOTAL_DATA: string = 'CONTAINER_BILL_PERFORM_POSITION_TOTAL_DATA'
export const PERFORM_POSITION_TOTAL_DATA_CREATE: string = 'CONTAINER_BILL_PERFORM_POSITION_TOTAL_DATA_CREATE'
export const PERFORM_POSITION_TOTAL_DATA_UPDATE: string = 'CONTAINER_BILL_PERFORM_POSITION_TOTAL_DATA_UPDATE'
export const PERFORM_POSITION_TOTAL_DATA_DELETE: string = 'CONTAINER_BILL_PERFORM_POSITION_TOTAL_DATA_DELETE'

export const PERFORM_EXCHANGE_TOTAL_DATA: string = 'CONTAINER_BILL_PERFORM_EXCHANGE_TOTAL_DATA'
export const PERFORM_EXCHANGE_TOTAL_DATA_RESET: string = 'CONTAINER_NOTE_PERFORM_EXCHANGE_TOTAL_DATA_RESET'
export const PERFORM_EXCHANGE_TOTAL_DATA_CREATE: string = 'CONTAINER_BILL_PERFORM_EXCHANGE_TOTAL_DATA_CREATE'
export const PERFORM_EXCHANGE_TOTAL_DATA_UPDATE: string = 'CONTAINER_BILL_PERFORM_EXCHANGE_TOTAL_DATA_UPDATE'

export const PERFORM_CALL_POST_EXCHANGE_CREATE: string = 'CONTAINER_BILL_PERFORM_CALL_POST_EXCHANGE_CREATE'
export const PERFORM_CALL_POST_EXCHANGE_CREATE_SUCCESS: string = 'CONTAINER_BILL_PERFORM_CALL_POST_EXCHANGE_CREATE_SUCCESS'
export const PERFORM_CALL_POST_EXCHANGE_CREATE_FAILURE: string = 'CONTAINER_BILL_PERFORM_CALL_POST_EXCHANGE_CREATE_FAILURE'

export const PERFORM_CALL_GET_EXCHANGE_ITEM: string = 'CONTAINER_BILL_PERFORM_CALL_GET_EXCHANGE_ITEM'
export const PERFORM_CALL_GET_EXCHANGE_ITEM_SUCCESS: string = 'CONTAINER_BILL_PERFORM_CALL_GET_EXCHANGE_ITEM_SUCCESS'
export const PERFORM_CALL_GET_EXCHANGE_ITEM_FAILURE: string = 'CONTAINER_BILL_PERFORM_CALL_GET_EXCHANGE_ITEM_FAILURE'

export const PERFORM_CALL_PUT_EXCHANGE_UPDATE: string = 'CONTAINER_BILL_PERFORM_CALL_PUT_EXCHANGE_UPDATE'
export const PERFORM_CALL_PUT_EXCHANGE_UPDATE_SUCCESS: string = 'CONTAINER_BILL_PERFORM_CALL_PUT_EXCHANGE_UPDATE_SUCCESS'
export const PERFORM_CALL_PUT_EXCHANGE_UPDATE_FAILURE: string = 'CONTAINER_BILL_PERFORM_CALL_PUT_EXCHANGE_UPDATE_FAILURE'

export const PERFORM_CALL_DELETE_EXCHANGE_DELETE: string = 'CONTAINER_BILL_PERFORM_CALL_DELETE_EXCHANGE_DELETE'
export const PERFORM_CALL_DELETE_EXCHANGE_DELETE_SUCCESS: string = 'CONTAINER_BILL_PERFORM_CALL_DELETE_EXCHANGE_DELETE_SUCCESS'
export const PERFORM_CALL_DELETE_EXCHANGE_DELETE_FAILURE: string = 'CONTAINER_BILL_PERFORM_CALL_DELETE_EXCHANGE_DELETE_FAILURE'

export const PERFORM_CALL_GET_POSITION_LIST: string = 'CONTAINER_BILL_PERFORM_CALL_GET_POSITION_LIST'
export const PERFORM_CALL_GET_POSITION_LIST_SUCCESS: string = 'CONTAINER_BILL_PERFORM_CALL_GET_POSITION_LIST_SUCCESS'
export const PERFORM_CALL_GET_POSITION_LIST_FAILURE: string = 'CONTAINER_BILL_PERFORM_CALL_GET_POSITION_LIST_FAILURE'

export const PERFORM_CALL_POST_POSITION_CREATE: string = 'CONTAINER_BILL_PERFORM_CALL_POST_POSITION_CREATE'
export const PERFORM_CALL_POST_POSITION_CREATE_SUCCESS: string = 'CONTAINER_BILL_PERFORM_CALL_POST_POSITION_CREATE_SUCCESS'
export const PERFORM_CALL_POST_POSITION_CREATE_FAILURE: string = 'CONTAINER_BILL_PERFORM_CALL_POST_POSITION_CREATE_FAILURE'

export const PERFORM_CALL_GET_POSITION_ITEM: string = 'CONTAINER_BILL_PERFORM_CALL_GET_POSITION_ITEM'
export const PERFORM_CALL_GET_POSITION_ITEM_SUCCESS: string = 'CONTAINER_BILL_PERFORM_CALL_GET_POSITION_ITEM_SUCCESS'
export const PERFORM_CALL_GET_POSITION_ITEM_FAILURE: string = 'CONTAINER_BILL_PERFORM_CALL_GET_POSITION_ITEM_FAILURE'

export const PERFORM_CALL_PUT_POSITION_UPDATE: string = 'CONTAINER_BILL_PERFORM_CALL_PUT_POSITION_UPDATE'
export const PERFORM_CALL_PUT_POSITION_UPDATE_SUCCESS: string = 'CONTAINER_BILL_PERFORM_CALL_PUT_POSITION_UPDATE_SUCCESS'
export const PERFORM_CALL_PUT_POSITION_UPDATE_FAILURE: string = 'CONTAINER_BILL_PERFORM_CALL_PUT_POSITION_UPDATE_FAILURE'

export const PERFORM_CALL_DELETE_POSITION_DELETE: string = 'CONTAINER_BILL_PERFORM_CALL_DELETE_POSITION_DELETE'
export const PERFORM_CALL_DELETE_POSITION_DELETE_SUCCESS: string = 'CONTAINER_BILL_PERFORM_CALL_DELETE_POSITION_DELETE_SUCCESS'
export const PERFORM_CALL_DELETE_POSITION_DELETE_FAILURE: string = 'CONTAINER_BILL_PERFORM_CALL_DELETE_POSITION_DELETE_FAILURE'

export const PERFORM_CALL_GET_FILE: string = 'CONTAINER_BILL_PERFORM_CALL_GET_FILE'
export const PERFORM_CALL_GET_FILE_SUCCESS: string = 'CONTAINER_BILL_PERFORM_CALL_GET_FILE_SUCCESS'
export const PERFORM_CALL_GET_FILE_FAILURE: string = 'CONTAINER_BILL_PERFORM_CALL_GET_FILE_FAILURE'

export const PERFORM_CALL_POST_FILE_UPLOAD: string = 'CONTAINER_BILL_PERFORM_CALL_POST_FILE_UPLOAD'
export const PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS: string = 'CONTAINER_BILL_PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS'
export const PERFORM_CALL_POST_FILE_UPLOAD_FAILURE: string = 'CONTAINER_BILL_PERFORM_CALL_POST_FILE_UPLOAD_FAILURE'

export const PERFORM_CALL_POST_FILE_LIST_UPLOAD: string = 'CONTAINER_BILL_PERFORM_CALL_POST_FILE_LIST_UPLOAD'
export const PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS: string = 'CONTAINER_BILL_PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS'
export const PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE: string = 'CONTAINER_BILL_PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE'

export const PERFORM_CALL_GET_FILE_INFO: string = 'CONTAINER_BILL_PERFORM_CALL_GET_FILE_INFO'
export const PERFORM_CALL_GET_FILE_INFO_SUCCESS: string = 'CONTAINER_BILL_PERFORM_CALL_GET_FILE_INFO_SUCCESS'
export const PERFORM_CALL_GET_FILE_INFO_FAILURE: string = 'CONTAINER_BILL_PERFORM_CALL_GET_FILE_INFO_FAILURE'

export const PERFORM_CALL_PUT_FILE_UPDATE: string = 'CONTAINER_BILL_PERFORM_CALL_PUT_FILE_UPDATE'
export const PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS: string = 'CONTAINER_BILL_PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS'
export const PERFORM_CALL_PUT_FILE_UPDATE_FAILURE: string = 'CONTAINER_BILL_PERFORM_CALL_PUT_FILE_UPDATE_FAILURE'

export const PERFORM_CALL_DELETE_FILE_DELETE: string = 'CONTAINER_BILL_PERFORM_CALL_DELETE_FILE_DELETE'
export const PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS: string = 'CONTAINER_BILL_PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS'
export const PERFORM_CALL_DELETE_FILE_DELETE_FAILURE: string = 'CONTAINER_BILL_PERFORM_CALL_DELETE_FILE_DELETE_FAILURE'

export const PERFORM_INPUT_MODAL_EXCHANGE: string = 'CONTAINER_BILL_PERFORM_INPUT_MODAL_EXCHANGE'
export const PERFORM_INPUT_EMPTY_EXCHANGE_LIST: string = 'CONTAINER_BILL_PERFORM_INPUT_EMPTY_EXCHANGE_LIST'

export const PERFORM_INPUT_MODAL_ON: string = 'CONTAINER_BILL_PERFORM_INPUT_MODAL_ON'
export const PERFORM_INPUT_MODAL_OFF: string = 'CONTAINER_BILL_PERFORM_INPUT_MODAL_OFF'

export const PERFORM_CONTAINER_INIT: string = 'CONTAINER_BILL_PERFORM_CONTAINER_INIT'

export type PERFORM_INPUT_FILE_LIST_CREATE_ROW_PAYLOAD = { inputNewPositionRow: Models.IPositionOnChangeNewRowData | null }
export const performInputNewPositionRow = (inputNewPositionRow: Models.IPositionOnChangeNewRowData | null): Models.IAction<PERFORM_INPUT_FILE_LIST_CREATE_ROW_PAYLOAD> => ({
    type: PERFORM_INPUT_NEW_POSITION_ROW,
    payload: {
        inputNewPositionRow: inputNewPositionRow,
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

export type PERFORM_INPUT_POSITION_ROW_PAYLOAD = { inputPositionRow: Models.IPositionOnChangeData | null }
export const performInputPositionRow = (inputPositionRow: Models.IPositionOnChangeData | null): Models.IAction<PERFORM_INPUT_POSITION_ROW_PAYLOAD> => ({
    type: PERFORM_INPUT_POSITION_ROW,
    payload: {
        inputPositionRow: inputPositionRow,
    },
})

export type PERFORM_INPUT_NEW_EXCHANGE_ROW_PAYLOAD = { inputNewExchangeRow: Models.IExchangeOnChangeNewRowData | null }
export const performInputNewExchangeRow = (inputNewExchangeRow: Models.IExchangeOnChangeNewRowData | null): Models.IAction<PERFORM_INPUT_NEW_EXCHANGE_ROW_PAYLOAD> => ({
    type: PERFORM_INPUT_NEW_EXCHANGE_ROW,
    payload: {
        inputNewExchangeRow: inputNewExchangeRow,
    },
})

export type PERFORM_INPUT_EXCHANGE_ROW_PAYLOAD = { inputExchangeRow: Models.IExchangeOnChangeData | null }
export const performInputExchangeRow = (inputExchangeRow: Models.IExchangeOnChangeData | null): Models.IAction<PERFORM_INPUT_EXCHANGE_ROW_PAYLOAD> => ({
    type: PERFORM_INPUT_EXCHANGE_ROW,
    payload: {
        inputExchangeRow: inputExchangeRow,
    },
})

export type PERFORM_POSITION_TOTAL_DATA_PAYLOAD = { newPositionTotalData: Service.IPositionListResponse | null }
export const performPositionTotalData = (newPositionTotalData: Service.IPositionListResponse | null): Models.IAction<PERFORM_POSITION_TOTAL_DATA_PAYLOAD> => ({
    type: PERFORM_POSITION_TOTAL_DATA,
    payload: {
        newPositionTotalData: newPositionTotalData,
    },
})

export type PERFORM_POSITION_TOTAL_DATA_CREATE_PAYLOAD = { newPositionTotalDataCreate: Service.IPositionListResponseItem | null }
export const performPositionTotalDataCreate = (newPositionTotalDataCreate: Service.IPositionListResponseItem | null): Models.IAction<PERFORM_POSITION_TOTAL_DATA_CREATE_PAYLOAD> => ({
    type: PERFORM_POSITION_TOTAL_DATA_CREATE,
    payload: {
        newPositionTotalDataCreate: newPositionTotalDataCreate,
    },
})

export type PERFORM_POSITION_TOTAL_DATA_UPDATE_PAYLOAD = { newPositionTotalDataUpdate: Service.IPositionListResponseItem | null }
export const performPositionTotalDataUpdate = (newPositionTotalDataUpdate: Service.IPositionListResponseItem | null): Models.IAction<PERFORM_POSITION_TOTAL_DATA_UPDATE_PAYLOAD> => ({
    type: PERFORM_POSITION_TOTAL_DATA_UPDATE,
    payload: {
        newPositionTotalDataUpdate: newPositionTotalDataUpdate,
    },
})

export type PERFORM_POSITION_TOTAL_DATA_DELETE_PAYLOAD = { newPositionTotalDataDelete: Service.IPositionListResponseItem | null }
export const performPositionTotalDataDelete = (newPositionTotalDataDelete: Service.IPositionListResponseItem | null): Models.IAction<PERFORM_POSITION_TOTAL_DATA_DELETE_PAYLOAD> => ({
    type: PERFORM_POSITION_TOTAL_DATA_DELETE,
    payload: {
        newPositionTotalDataDelete: newPositionTotalDataDelete,
    },
})

export type PERFORM_EXCHANGE_TOTAL_DATA_PAYLOAD = { newExchangeTotalData: Service.IExchangeResponse[] | null }
export const performExchangeTotalData = (newExchangeTotalData: Service.IExchangeResponse[] | null): Models.IAction<PERFORM_EXCHANGE_TOTAL_DATA_PAYLOAD> => ({
    type: PERFORM_EXCHANGE_TOTAL_DATA,
    payload: {
        newExchangeTotalData: newExchangeTotalData,
    },
})

export type PERFORM_EXCHANGE_TOTAL_DATA_RESET_PAYLOAD = {}
export const performExchangeTotalDataReset = (): Models.IAction<PERFORM_EXCHANGE_TOTAL_DATA_RESET_PAYLOAD> => ({
    type: PERFORM_EXCHANGE_TOTAL_DATA_RESET,
    payload: {},
})

export type PERFORM_EXCHANGE_TOTAL_DATA_CREATE_PAYLOAD = { newExchangeTotalDataCreate: Service.IExchangeResponse | null }
export const performExchangeTotalDataCreate = (newExchangeTotalDataCreate: Service.IExchangeResponse | null): Models.IAction<PERFORM_EXCHANGE_TOTAL_DATA_CREATE_PAYLOAD> => ({
    type: PERFORM_EXCHANGE_TOTAL_DATA_CREATE,
    payload: {
        newExchangeTotalDataCreate: newExchangeTotalDataCreate,
    },
})

export type PERFORM_EXCHANGE_TOTAL_DATA_UPDATE_PAYLOAD = { newExchangeTotalDataUpdate: Service.IExchangeResponse | null }
export const performExchangeTotalDataUpdate = (newExchangeTotalDataUpdate: Service.IExchangeResponse | null): Models.IAction<PERFORM_EXCHANGE_TOTAL_DATA_UPDATE_PAYLOAD> => ({
    type: PERFORM_EXCHANGE_TOTAL_DATA_UPDATE,
    payload: {
        newExchangeTotalDataUpdate: newExchangeTotalDataUpdate,
    },
})

export type PERFORM_CALL_POST_EXCHANGE_CREATE_PAYLOAD = {}
export const callPostExchangeCreate = (): Models.IAction<PERFORM_CALL_POST_EXCHANGE_CREATE_PAYLOAD> => ({
    type: PERFORM_CALL_POST_EXCHANGE_CREATE,
    payload: {},
})

export type PERFORM_CALL_POST_EXCHANGE_CREATE_SUCCESS_PAYLOAD = { data: Service.IExchangeResponse }
export const callPostExchangeCreateSuccess = (data: Service.IExchangeResponse): Models.IAction<PERFORM_CALL_POST_EXCHANGE_CREATE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_POST_EXCHANGE_CREATE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_POST_EXCHANGE_CREATE_FAILURE_PAYLOAD = { error: Service.IError }
export const callPostExchangeCreateFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_POST_EXCHANGE_CREATE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_POST_EXCHANGE_CREATE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_GET_EXCHANGE_ITEM_PAYLOAD = {}
export const callGetExchangeItem = (): Models.IAction<PERFORM_CALL_GET_EXCHANGE_ITEM_PAYLOAD> => ({
    type: PERFORM_CALL_GET_EXCHANGE_ITEM,
    payload: {},
})

export type PERFORM_CALL_GET_EXCHANGE_ITEM_SUCCESS_PAYLOAD = { data: Service.IExchangeResponse }
export const callGetExchangeItemSuccess = (data: Service.IExchangeResponse): Models.IAction<PERFORM_CALL_GET_EXCHANGE_ITEM_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_EXCHANGE_ITEM_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_EXCHANGE_ITEM_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetExchangeItemFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_EXCHANGE_ITEM_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_EXCHANGE_ITEM_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_PUT_EXCHANGE_UPDATE_PAYLOAD = {}
export const callPutExchangeUpdate = (): Models.IAction<PERFORM_CALL_PUT_EXCHANGE_UPDATE_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_EXCHANGE_UPDATE,
    payload: {},
})

export type PERFORM_CALL_PUT_EXCHANGE_UPDATE_SUCCESS_PAYLOAD = { data: Service.IExchangeResponse }
export const callPutExchangeUpdateSuccess = (data: Service.IExchangeResponse): Models.IAction<PERFORM_CALL_PUT_EXCHANGE_UPDATE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_EXCHANGE_UPDATE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_PUT_EXCHANGE_UPDATE_FAILURE_PAYLOAD = { error: Service.IError }
export const callPutExchangeUpdateFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_PUT_EXCHANGE_UPDATE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_EXCHANGE_UPDATE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_DELETE_EXCHANGE_DELETE_PAYLOAD = {}
export const callDeleteExchangeDelete = (): Models.IAction<PERFORM_CALL_DELETE_EXCHANGE_DELETE_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_EXCHANGE_DELETE,
    payload: {},
})

export type PERFORM_CALL_DELETE_EXCHANGE_DELETE_SUCCESS_PAYLOAD = { data: Service.IExchangeResponse }
export const callDeleteExchangeDeleteSuccess = (data: Service.IExchangeResponse): Models.IAction<PERFORM_CALL_DELETE_EXCHANGE_DELETE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_EXCHANGE_DELETE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_DELETE_EXCHANGE_DELETE_FAILURE_PAYLOAD = { error: Service.IError }
export const callDeleteExchangeDeleteFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_DELETE_EXCHANGE_DELETE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_EXCHANGE_DELETE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_GET_POSITION_LIST_PAYLOAD = {}
export const callGetPositionList = (): Models.IAction<PERFORM_CALL_GET_POSITION_LIST_PAYLOAD> => ({
    type: PERFORM_CALL_GET_POSITION_LIST,
    payload: {},
})

export type PERFORM_CALL_GET_POSITION_LIST_SUCCESS_PAYLOAD = { data: Service.IPositionListResponse }
export const callGetPositionListSuccess = (data: Service.IPositionListResponse): Models.IAction<PERFORM_CALL_GET_POSITION_LIST_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_POSITION_LIST_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_POSITION_LIST_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetPositionListFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_POSITION_LIST_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_POSITION_LIST_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_POST_POSITION_CREATE_PAYLOAD = {}
export const callPostPositionCreate = (): Models.IAction<PERFORM_CALL_POST_POSITION_CREATE_PAYLOAD> => ({
    type: PERFORM_CALL_POST_POSITION_CREATE,
    payload: {},
})

export type PERFORM_CALL_POST_POSITION_CREATE_SUCCESS_PAYLOAD = { data: Service.IPositionListResponseItem }
export const callPostPositionCreateSuccess = (data: Service.IPositionListResponseItem): Models.IAction<PERFORM_CALL_POST_POSITION_CREATE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_POST_POSITION_CREATE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_POST_POSITION_CREATE_FAILURE_PAYLOAD = { error: Service.IError }
export const callPostPositionCreateFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_POST_POSITION_CREATE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_POST_POSITION_CREATE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_GET_POSITION_ITEM_PAYLOAD = {}
export const callGetPositionItem = (): Models.IAction<PERFORM_CALL_GET_POSITION_ITEM_PAYLOAD> => ({
    type: PERFORM_CALL_GET_POSITION_ITEM,
    payload: {},
})

export type PERFORM_CALL_GET_POSITION_ITEM_SUCCESS_PAYLOAD = { data: Service.IPositionListResponseItem }
export const callGetPositionItemSuccess = (data: Service.IPositionListResponseItem): Models.IAction<PERFORM_CALL_GET_POSITION_ITEM_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_POSITION_ITEM_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_POSITION_ITEM_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetPositionItemFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_POSITION_ITEM_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_POSITION_ITEM_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_PUT_POSITION_UPDATE_PAYLOAD = {}
export const callPutPositionUpdate = (): Models.IAction<PERFORM_CALL_PUT_POSITION_UPDATE_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_POSITION_UPDATE,
    payload: {},
})

export type PERFORM_CALL_PUT_POSITION_UPDATE_SUCCESS_PAYLOAD = { data: Service.IPositionListResponseItem }
export const callPutPositionUpdateSuccess = (data: Service.IPositionListResponseItem): Models.IAction<PERFORM_CALL_PUT_POSITION_UPDATE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_POSITION_UPDATE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_PUT_POSITION_UPDATE_FAILURE_PAYLOAD = { error: Service.IError }
export const callPutPositionUpdateFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_PUT_POSITION_UPDATE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_POSITION_UPDATE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_DELETE_POSITION_DELETE_PAYLOAD = {}
export const callDeletePositionDelete = (): Models.IAction<PERFORM_CALL_DELETE_POSITION_DELETE_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_POSITION_DELETE,
    payload: {},
})

export type PERFORM_CALL_DELETE_POSITION_DELETE_SUCCESS_PAYLOAD = { data: Service.IPositionListResponseItem }
export const callDeletePositionDeleteSuccess = (data: Service.IPositionListResponseItem): Models.IAction<PERFORM_CALL_DELETE_POSITION_DELETE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_POSITION_DELETE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_DELETE_POSITION_DELETE_FAILURE_PAYLOAD = { error: Service.IError }
export const callDeletePositionDeleteFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_DELETE_POSITION_DELETE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_POSITION_DELETE_FAILURE,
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

export type PERFORM_INPUT_MODAL_EXCHANGE_PAYLOAD = { inputModalExchange: string | null }
export const performInputModalExchange = (inputModalExchange: string | null): Models.IAction<PERFORM_INPUT_MODAL_EXCHANGE_PAYLOAD> => ({
    type: PERFORM_INPUT_MODAL_EXCHANGE,
    payload: {
        inputModalExchange: inputModalExchange,
    },
})

export type PERFORM_INPUT_MODAL_ON_PAYLOAD = { inputModal: boolean }
export const performInputModalOn = (): Models.IAction<PERFORM_INPUT_MODAL_ON_PAYLOAD> => ({
    type: PERFORM_INPUT_MODAL_ON,
    payload: {
        inputModal: true,
    },
})

export type PERFORM_INPUT_MODAL_OFF_PAYLOAD = { inputModal: boolean }
export const performInputModalOff = (): Models.IAction<PERFORM_INPUT_MODAL_OFF_PAYLOAD> => ({
    type: PERFORM_INPUT_MODAL_OFF,
    payload: {
        inputModal: false,
    },
})

export type PERFORM_INPUT_EMPTY_EXCHANGE_LIST_PAYLOAD = { inputEmptyExchangeList: Models.IExchangeTotalDataItem[] | null }
export const performInputEmptyExchangeList = (inputEmptyExchangeList: Models.IExchangeTotalDataItem[] | null): Models.IAction<PERFORM_INPUT_EMPTY_EXCHANGE_LIST_PAYLOAD> => ({
    type: PERFORM_INPUT_EMPTY_EXCHANGE_LIST,
    payload: {
        inputEmptyExchangeList: inputEmptyExchangeList,
    },
})

export type PERFORM_CONTAINER_INIT_PAYLOAD = { /** TYPING */ }
export const performContainerInit = (): Models.IAction<PERFORM_CONTAINER_INIT_PAYLOAD> => ({
    type: PERFORM_CONTAINER_INIT,
    payload: { /** DATA WHILE INITIAL */ },
})
