/**
 * Actions of Main container.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

export const PERFORM_INPUT_MAIN_GOAL: string = 'CONTAINER_MAIN_PERFORM_INPUT_MAIN_GOAL'
export const PERFORM_INPUT_MAIN_IMAGE: string = 'CONTAINER_MAIN_PERFORM_INPUT_MAIN_IMAGE'
export const PERFORM_INPUT_NEW_BILL_NAME: string = 'CONTAINER_MAIN_PERFORM_INPUT_NEW_BILL_NAME'
export const PERFORM_INPUT_BILL_NAME_EDIT: string = 'CONTAINER_MAIN_PERFORM_INPUT_BILL_NAME_EDIT'

export const PERFORM_INPUT_MAIN_GOAL_EDIT_ON: string = 'CONTAINER_MAIN_PERFORM_INPUT_MAIN_GOAL_EDIT_ON'
export const PERFORM_INPUT_MAIN_GOAL_EDIT_OFF: string = 'CONTAINER_MAIN_PERFORM_INPUT_MAIN_GOAL_EDIT_OFF'

export const PERFORM_INPUT_NEW_BILL_ON: string = 'CONTAINER_MAIN_PERFORM_INPUT_NEW_BILL_ON'
export const PERFORM_INPUT_NEW_BILL_OFF: string = 'CONTAINER_MAIN_PERFORM_INPUT_NEW_BILL_OFF'

export const PERFORM_INPUT_BILL_DELETE: string = 'CONTAINER_MAIN_PERFORM_INPUT_BILL_DELETE'

export const PERFORM_CALL_GET_PRIMARY_TARGET: string = 'CONTAINER_MAIN_PERFORM_CALL_GET_PRIMARY_TARGET'
export const PERFORM_CALL_GET_PRIMARY_TARGET_SUCCESS: string = 'CONTAINER_MAIN_PERFORM_CALL_GET_PRIMARY_TARGET_SUCCESS'
export const PERFORM_CALL_GET_PRIMARY_TARGET_FAILURE: string = 'CONTAINER_MAIN_PERFORM_CALL_GET_PRIMARY_TARGET_FAILURE'

export const PERFORM_CALL_POST_PRIMARY_TARGET_CREATE: string = 'CONTAINER_MAIN_PERFORM_CALL_POST_PRIMARY_TARGET_CREATE'
export const PERFORM_CALL_POST_PRIMARY_TARGET_CREATE_SUCCESS: string = 'CONTAINER_MAIN_PERFORM_CALL_POST_PRIMARY_TARGET_CREATE_SUCCESS'
export const PERFORM_CALL_POST_PRIMARY_TARGET_CREATE_FAILURE: string = 'CONTAINER_MAIN_PERFORM_CALL_POST_PRIMARY_TARGET_CREATE_FAILURE'

export const PERFORM_CALL_GET_BILL_LIST: string = 'CONTAINER_MAIN_PERFORM_CALL_GET_BILL_LIST'
export const PERFORM_CALL_GET_BILL_LIST_SUCCESS: string = 'CONTAINER_MAIN_PERFORM_CALL_GET_BILL_LIST_SUCCESS'
export const PERFORM_CALL_GET_BILL_LIST_FAILURE: string = 'CONTAINER_MAIN_PERFORM_CALL_GET_BILL_LIST_FAILURE'

export const PERFORM_CALL_POST_BILL_CREATE: string = 'CONTAINER_MAIN_PERFORM_CALL_POST_BILL_CREATE'
export const PERFORM_CALL_POST_BILL_CREATE_SUCCESS: string = 'CONTAINER_MAIN_PERFORM_CALL_POST_BILL_CREATE_SUCCESS'
export const PERFORM_CALL_POST_BILL_CREATE_FAILURE: string = 'CONTAINER_MAIN_PERFORM_CALL_POST_BILL_CREATE_FAILURE'

export const PERFORM_CALL_GET_BILL_ITEM: string = 'CONTAINER_MAIN_PERFORM_CALL_GET_BILL_ITEM'
export const PERFORM_CALL_GET_BILL_ITEM_SUCCESS: string = 'CONTAINER_MAIN_PERFORM_CALL_GET_BILL_ITEM_SUCCESS'
export const PERFORM_CALL_GET_BILL_ITEM_FAILURE: string = 'CONTAINER_MAIN_PERFORM_CALL_GET_BILL_ITEM_FAILURE'

export const PERFORM_CALL_PUT_BILL_UPDATE: string = 'CONTAINER_MAIN_PERFORM_CALL_PUT_BILL_UPDATE'
export const PERFORM_CALL_PUT_BILL_UPDATE_SUCCESS: string = 'CONTAINER_MAIN_PERFORM_CALL_PUT_BILL_UPDATE_SUCCESS'
export const PERFORM_CALL_PUT_BILL_UPDATE_FAILURE: string = 'CONTAINER_MAIN_PERFORM_CALL_PUT_BILL_UPDATE_FAILURE'

export const PERFORM_CALL_DELETE_BILL_DELETE: string = 'CONTAINER_MAIN_PERFORM_CALL_DELETE_BILL_DELETE'
export const PERFORM_CALL_DELETE_BILL_DELETE_SUCCESS: string = 'CONTAINER_MAIN_PERFORM_CALL_DELETE_BILL_DELETE_SUCCESS'
export const PERFORM_CALL_DELETE_BILL_DELETE_FAILURE: string = 'CONTAINER_MAIN_PERFORM_CALL_DELETE_BILL_DELETE_FAILURE'

export const PERFORM_CALL_GET_FILE: string = 'CONTAINER_MAIN_PERFORM_CALL_GET_FILE'
export const PERFORM_CALL_GET_FILE_SUCCESS: string = 'CONTAINER_MAIN_PERFORM_CALL_GET_FILE_SUCCESS'
export const PERFORM_CALL_GET_FILE_FAILURE: string = 'CONTAINER_MAIN_PERFORM_CALL_GET_FILE_FAILURE'

export const PERFORM_CALL_POST_FILE_UPLOAD: string = 'CONTAINER_MAIN_PERFORM_CALL_POST_FILE_UPLOAD'
export const PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS: string = 'CONTAINER_MAIN_PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS'
export const PERFORM_CALL_POST_FILE_UPLOAD_FAILURE: string = 'CONTAINER_MAIN_PERFORM_CALL_POST_FILE_UPLOAD_FAILURE'

export const PERFORM_CALL_GET_FILE_INFO: string = 'CONTAINER_MAIN_PERFORM_CALL_GET_FILE_INFO'
export const PERFORM_CALL_GET_FILE_INFO_SUCCESS: string = 'CONTAINER_MAIN_PERFORM_CALL_GET_FILE_INFO_SUCCESS'
export const PERFORM_CALL_GET_FILE_INFO_FAILURE: string = 'CONTAINER_MAIN_PERFORM_CALL_GET_FILE_INFO_FAILURE'

export const PERFORM_CALL_PUT_FILE_UPDATE: string = 'CONTAINER_MAIN_PERFORM_CALL_PUT_FILE_UPDATE'
export const PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS: string = 'CONTAINER_MAIN_PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS'
export const PERFORM_CALL_PUT_FILE_UPDATE_FAILURE: string = 'CONTAINER_MAIN_PERFORM_CALL_PUT_FILE_UPDATE_FAILURE'

export const PERFORM_CALL_DELETE_FILE_DELETE: string = 'CONTAINER_MAIN_PERFORM_CALL_DELETE_FILE_DELETE'
export const PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS: string = 'CONTAINER_MAIN_PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS'
export const PERFORM_CALL_DELETE_FILE_DELETE_FAILURE: string = 'CONTAINER_MAIN_PERFORM_CALL_DELETE_FILE_DELETE_FAILURE'

export const PERFORM_CONTAINER_INIT: string = 'CONTAINER_MAIN_PERFORM_CONTAINER_INIT'

export type PERFORM_INPUT_MAIN_GOAL_PAYLOAD = { goal: string | null }
export const performInputMainGoal = (goal: string | null): Models.IAction<PERFORM_INPUT_MAIN_GOAL_PAYLOAD> => ({
    type: PERFORM_INPUT_MAIN_GOAL,
    payload: {
        goal: goal,
    },
})

export type PERFORM_INPUT_MAIN_IMAGE_PAYLOAD = { image: File | null }
export const performInputMainImage = (image: File | null): Models.IAction<PERFORM_INPUT_MAIN_IMAGE_PAYLOAD> => ({
    type: PERFORM_INPUT_MAIN_IMAGE,
    payload: {
        image: image,
    },
})

export type PERFORM_INPUT_NEW_BILL_NAME_PAYLOAD = { billName: string }
export const performInputNewBillName = (billName: string): Models.IAction<PERFORM_INPUT_NEW_BILL_NAME_PAYLOAD> => ({
    type: PERFORM_INPUT_NEW_BILL_NAME,
    payload: {
        billName: billName,
    },
})

export type PERFORM_INPUT_BILL_NAME_EDIT_PAYLOAD = { billName: Models.IBillNameEdit | null }
export const performInputBillNameEdit = (billName: Models.IBillNameEdit | null): Models.IAction<PERFORM_INPUT_BILL_NAME_EDIT_PAYLOAD> => ({
    type: PERFORM_INPUT_BILL_NAME_EDIT,
    payload: {
        billName: billName,
    },
})

export type PERFORM_INPUT_MAIN_GOAL_EDIT_ON_PAYLOAD = { inputMainGoalEdit: boolean }
export const performInputMainGoalEditOn = (): Models.IAction<PERFORM_INPUT_MAIN_GOAL_EDIT_ON_PAYLOAD> => ({
    type: PERFORM_INPUT_MAIN_GOAL_EDIT_ON,
    payload: {
        inputMainGoalEdit: true,
    },
})

export type PERFORM_INPUT_MAIN_GOAL_EDIT_OFF_PAYLOAD = { inputMainGoalEdit: boolean }
export const performInputMainGoalEditOff = (): Models.IAction<PERFORM_INPUT_MAIN_GOAL_EDIT_OFF_PAYLOAD> => ({
    type: PERFORM_INPUT_MAIN_GOAL_EDIT_OFF,
    payload: {
        inputMainGoalEdit: false,
    },
})

export type PERFORM_INPUT_NEW_BILL_ON_PAYLOAD = { inputNewBill: boolean }
export const performInputNewBillOn = (): Models.IAction<PERFORM_INPUT_NEW_BILL_ON_PAYLOAD> => ({
    type: PERFORM_INPUT_NEW_BILL_ON,
    payload: {
        inputNewBill: true,
    },
})

export type PERFORM_INPUT_NEW_BILL_OFF_PAYLOAD = { inputNewBill: boolean }
export const performInputNewBillOff = (): Models.IAction<PERFORM_INPUT_NEW_BILL_OFF_PAYLOAD> => ({
    type: PERFORM_INPUT_NEW_BILL_OFF,
    payload: {
        inputNewBill: false,
    },
})

export type PERFORM_INPUT_BILL_DELETE_PAYLOAD = { inputBillDelete: string | null }
export const performInputBillDelete = (inputBillDelete: string | null): Models.IAction<PERFORM_INPUT_BILL_DELETE_PAYLOAD> => ({
    type: PERFORM_INPUT_BILL_DELETE,
    payload: {
        inputBillDelete: inputBillDelete,
    },
})

export type PERFORM_CALL_GET_PRIMARY_TARGET_PAYLOAD = {}
export const callGetPrimaryTarget = (): Models.IAction<PERFORM_CALL_GET_PRIMARY_TARGET_PAYLOAD> => ({
    type: PERFORM_CALL_GET_PRIMARY_TARGET,
    payload: {},
})

export type PERFORM_CALL_GET_PRIMARY_TARGET_SUCCESS_PAYLOAD = { data: Service.IPrimaryTargetResponse }
export const callGetPrimaryTargetSuccess = (data: Service.IPrimaryTargetResponse): Models.IAction<PERFORM_CALL_GET_PRIMARY_TARGET_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_PRIMARY_TARGET_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_PRIMARY_TARGET_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetPrimaryTargetFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_PRIMARY_TARGET_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_PRIMARY_TARGET_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_POST_PRIMARY_TARGET_CREATE_PAYLOAD = {}
export const callPostPrimaryTargetCreate = (): Models.IAction<PERFORM_CALL_POST_PRIMARY_TARGET_CREATE_PAYLOAD> => ({
    type: PERFORM_CALL_POST_PRIMARY_TARGET_CREATE,
    payload: {},
})

export type PERFORM_CALL_POST_PRIMARY_TARGET_CREATE_SUCCESS_PAYLOAD = { data: Service.IPrimaryTargetResponse }
export const callPostPrimaryTargetCreateSuccess = (data: Service.IPrimaryTargetResponse): Models.IAction<PERFORM_CALL_POST_PRIMARY_TARGET_CREATE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_POST_PRIMARY_TARGET_CREATE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_POST_PRIMARY_TARGET_CREATE_FAILURE_PAYLOAD = { error: Service.IError }
export const callPostPrimaryTargetCreateFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_POST_PRIMARY_TARGET_CREATE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_POST_PRIMARY_TARGET_CREATE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_GET_BILL_LIST_PAYLOAD = {}
export const callGetBillList = (): Models.IAction<PERFORM_CALL_GET_BILL_LIST_PAYLOAD> => ({
    type: PERFORM_CALL_GET_BILL_LIST,
    payload: {},
})

export type PERFORM_CALL_GET_BILL_LIST_SUCCESS_PAYLOAD = { data: Service.IBillListResponse }
export const callGetBillListSuccess = (data: Service.IBillListResponse): Models.IAction<PERFORM_CALL_GET_BILL_LIST_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_BILL_LIST_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_BILL_LIST_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetBillListFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_BILL_LIST_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_BILL_LIST_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_POST_BILL_CREATE_PAYLOAD = {}
export const callPostBillCreate = (): Models.IAction<PERFORM_CALL_POST_BILL_CREATE_PAYLOAD> => ({
    type: PERFORM_CALL_POST_BILL_CREATE,
    payload: {},
})

export type PERFORM_CALL_POST_BILL_CREATE_SUCCESS_PAYLOAD = { data: Service.IBillItemResponse }
export const callPostBillCreateSuccess = (data: Service.IBillItemResponse): Models.IAction<PERFORM_CALL_POST_BILL_CREATE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_POST_BILL_CREATE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_POST_BILL_CREATE_FAILURE_PAYLOAD = { error: Service.IError }
export const callPostBillCreateFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_POST_BILL_CREATE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_POST_BILL_CREATE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_GET_BILL_ITEM_PAYLOAD = {}
export const callGetBillItem = (): Models.IAction<PERFORM_CALL_GET_BILL_ITEM_PAYLOAD> => ({
    type: PERFORM_CALL_GET_BILL_ITEM,
    payload: {},
})

export type PERFORM_CALL_GET_BILL_ITEM_SUCCESS_PAYLOAD = { data: Service.IBillItemResponse }
export const callGetBillItemSuccess = (data: Service.IBillItemResponse): Models.IAction<PERFORM_CALL_GET_BILL_ITEM_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_BILL_ITEM_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_BILL_ITEM_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetBillItemFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_BILL_ITEM_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_BILL_ITEM_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_PUT_BILL_UPDATE_PAYLOAD = {}
export const callPutBillUpdate = (): Models.IAction<PERFORM_CALL_PUT_BILL_UPDATE_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_BILL_UPDATE,
    payload: {},
})

export type PERFORM_CALL_PUT_BILL_UPDATE_SUCCESS_PAYLOAD = { data: Service.IBillItemResponse }
export const callPutBillUpdateSuccess = (data: Service.IBillItemResponse): Models.IAction<PERFORM_CALL_PUT_BILL_UPDATE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_BILL_UPDATE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_PUT_BILL_UPDATE_FAILURE_PAYLOAD = { error: Service.IError }
export const callPutBillUpdateFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_PUT_BILL_UPDATE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_PUT_BILL_UPDATE_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_DELETE_BILL_DELETE_PAYLOAD = {}
export const callDeleteBillDelete = (): Models.IAction<PERFORM_CALL_DELETE_BILL_DELETE_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_BILL_DELETE,
    payload: {},
})

export type PERFORM_CALL_DELETE_BILL_DELETE_SUCCESS_PAYLOAD = { data: Service.IBillItemResponse }
export const callDeleteBillDeleteSuccess = (data: Service.IBillItemResponse): Models.IAction<PERFORM_CALL_DELETE_BILL_DELETE_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_BILL_DELETE_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_DELETE_BILL_DELETE_FAILURE_PAYLOAD = { error: Service.IError }
export const callDeleteBillDeleteFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_DELETE_BILL_DELETE_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_DELETE_BILL_DELETE_FAILURE,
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
