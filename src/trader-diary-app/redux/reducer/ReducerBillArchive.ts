/**
 * Reducer of BillArchive container.
 *
 * @author Makhonin I.V.
 */

import { handleActions } from 'redux-actions'

import {
    Config,
    GlobalUtil,
} from 'trader-diary-app'

import { Models } from 'trader-diary-models'
import { State } from 'trader-diary-app'

import * as actionsBillArchive from '../action/ActionBillArchive'
import * as ModelsBillArchive from '../../models/ModelsBillArchive'

const isDev: boolean = Config.getIsDevelopmentMode()

const handleActionsCustom = handleActions as any

const reducerAuthorized = handleActionsCustom({

    [actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_LIST]: (state: State.IBillArchiveState, action: Models.IAction<actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_LIST_PAYLOAD>): State.IBillArchiveState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_LIST)

        let result: State.IBillArchiveState = {
            ...state,
            archiveList: {
                ...state.archiveList,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_LIST, 100, isDev)

        return result
    },

    [actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_LIST_SUCCESS]: (state: State.IBillArchiveState, action: Models.IAction<actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_LIST_SUCCESS_PAYLOAD>): State.IBillArchiveState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_LIST_SUCCESS)

        let result: State.IBillArchiveState = {
            ...state,
            archiveList: {
                ...state.archiveList,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_LIST_SUCCESS, 100, isDev)

        return result
    },

    [actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_LIST_FAILURE]: (state: State.IBillArchiveState, action: Models.IAction<actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_LIST_FAILURE_PAYLOAD>): State.IBillArchiveState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_LIST_FAILURE)

        let result: State.IBillArchiveState = {
            ...state,
            archiveList: {
                ...state.archiveList,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_LIST_FAILURE, 100, isDev)

        return result
    },

    [actionsBillArchive.PERFORM_CALL_POST_ARCHIVE_CREATE]: (state: State.IBillArchiveState, action: Models.IAction<actionsBillArchive.PERFORM_CALL_POST_ARCHIVE_CREATE_PAYLOAD>): State.IBillArchiveState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBillArchive.PERFORM_CALL_POST_ARCHIVE_CREATE)

        let result: State.IBillArchiveState = {
            ...state,
            archiveCreate: {
                ...state.archiveCreate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBillArchive.PERFORM_CALL_POST_ARCHIVE_CREATE, 100, isDev)

        return result
    },

    [actionsBillArchive.PERFORM_CALL_POST_ARCHIVE_CREATE_SUCCESS]: (state: State.IBillArchiveState, action: Models.IAction<actionsBillArchive.PERFORM_CALL_POST_ARCHIVE_CREATE_SUCCESS_PAYLOAD>): State.IBillArchiveState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBillArchive.PERFORM_CALL_POST_ARCHIVE_CREATE_SUCCESS)

        let result: State.IBillArchiveState = {
            ...state,
            archiveCreate: {
                ...state.archiveCreate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBillArchive.PERFORM_CALL_POST_ARCHIVE_CREATE_SUCCESS, 100, isDev)

        return result
    },

    [actionsBillArchive.PERFORM_CALL_POST_ARCHIVE_CREATE_FAILURE]: (state: State.IBillArchiveState, action: Models.IAction<actionsBillArchive.PERFORM_CALL_POST_ARCHIVE_CREATE_FAILURE_PAYLOAD>): State.IBillArchiveState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBillArchive.PERFORM_CALL_POST_ARCHIVE_CREATE_FAILURE)

        let result: State.IBillArchiveState = {
            ...state,
            archiveCreate: {
                ...state.archiveCreate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBillArchive.PERFORM_CALL_POST_ARCHIVE_CREATE_FAILURE, 100, isDev)

        return result
    },

    [actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_ITEM]: (state: State.IBillArchiveState, action: Models.IAction<actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_ITEM_PAYLOAD>): State.IBillArchiveState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_ITEM)

        let result: State.IBillArchiveState = {
            ...state,
            archiveItem: {
                ...state.archiveItem,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_ITEM, 100, isDev)

        return result
    },

    [actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_ITEM_SUCCESS]: (state: State.IBillArchiveState, action: Models.IAction<actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_ITEM_SUCCESS_PAYLOAD>): State.IBillArchiveState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_ITEM_SUCCESS)

        let result: State.IBillArchiveState = {
            ...state,
            archiveItem: {
                ...state.archiveItem,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_ITEM_SUCCESS, 100, isDev)

        return result
    },

    [actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_ITEM_FAILURE]: (state: State.IBillArchiveState, action: Models.IAction<actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_ITEM_FAILURE_PAYLOAD>): State.IBillArchiveState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_ITEM_FAILURE)

        let result: State.IBillArchiveState = {
            ...state,
            archiveItem: {
                ...state.archiveItem,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBillArchive.PERFORM_CALL_GET_ARCHIVE_ITEM_FAILURE, 100, isDev)

        return result
    },

    [actionsBillArchive.PERFORM_CALL_DELETE_ARCHIVE_DELETE]: (state: State.IBillArchiveState, action: Models.IAction<actionsBillArchive.PERFORM_CALL_DELETE_ARCHIVE_DELETE_PAYLOAD>): State.IBillArchiveState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBillArchive.PERFORM_CALL_DELETE_ARCHIVE_DELETE)

        let result: State.IBillArchiveState = {
            ...state,
            archiveDelete: {
                ...state.archiveDelete,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBillArchive.PERFORM_CALL_DELETE_ARCHIVE_DELETE, 100, isDev)

        return result
    },

    [actionsBillArchive.PERFORM_CALL_DELETE_ARCHIVE_DELETE_SUCCESS]: (state: State.IBillArchiveState, action: Models.IAction<actionsBillArchive.PERFORM_CALL_DELETE_ARCHIVE_DELETE_SUCCESS_PAYLOAD>): State.IBillArchiveState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBillArchive.PERFORM_CALL_DELETE_ARCHIVE_DELETE_SUCCESS)

        let result: State.IBillArchiveState = {
            ...state,
            archiveDelete: {
                ...state.archiveDelete,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBillArchive.PERFORM_CALL_DELETE_ARCHIVE_DELETE_SUCCESS, 100, isDev)

        return result
    },

    [actionsBillArchive.PERFORM_CALL_DELETE_ARCHIVE_DELETE_FAILURE]: (state: State.IBillArchiveState, action: Models.IAction<actionsBillArchive.PERFORM_CALL_DELETE_ARCHIVE_DELETE_FAILURE_PAYLOAD>): State.IBillArchiveState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBillArchive.PERFORM_CALL_DELETE_ARCHIVE_DELETE_FAILURE)

        let result: State.IBillArchiveState = {
            ...state,
            archiveDelete: {
                ...state.archiveDelete,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBillArchive.PERFORM_CALL_DELETE_ARCHIVE_DELETE_FAILURE, 100, isDev)

        return result
    },

    [actionsBillArchive.PERFORM_INPUT_ARCHIVE_BILL_ID]: (state: State.IBillArchiveState, action: Models.IAction<actionsBillArchive.PERFORM_INPUT_ARCHIVE_BILL_ID_PAYLOAD>): State.IBillArchiveState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBillArchive.PERFORM_INPUT_ARCHIVE_BILL_ID)

        let result: State.IBillArchiveState = {
            ...state,
            inputArchiveBillId: action.payload.inputArchiveBillId,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBillArchive.PERFORM_INPUT_ARCHIVE_BILL_ID, 100, isDev)

        return result
    },

    [actionsBillArchive.PERFORM_INPUT_MODALE_DELETE_BILL_ON]: (state: State.IBillArchiveState, action: Models.IAction<actionsBillArchive.PERFORM_INPUT_MODALE_DELETE_BILL_ON_PAYLOAD>): State.IBillArchiveState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBillArchive.PERFORM_INPUT_MODALE_DELETE_BILL_ON)

        let result: State.IBillArchiveState = {
            ...state,
            inputModalDeleteBill: action.payload.inputModalDeleteBill,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBillArchive.PERFORM_INPUT_MODALE_DELETE_BILL_ON, 100, isDev)

        return result
    },

    [actionsBillArchive.PERFORM_INPUT_MODALE_DELETE_BILL_OFF]: (state: State.IBillArchiveState, action: Models.IAction<actionsBillArchive.PERFORM_INPUT_MODALE_DELETE_BILL_OFF_PAYLOAD>): State.IBillArchiveState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBillArchive.PERFORM_INPUT_MODALE_DELETE_BILL_OFF)

        let result: State.IBillArchiveState = {
            ...state,
            inputModalDeleteBill: action.payload.inputModalDeleteBill,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBillArchive.PERFORM_INPUT_MODALE_DELETE_BILL_OFF, 100, isDev)

        return result
    },

    [actionsBillArchive.PERFORM_INPUT_MODAL_EXCHANGE]: (state: State.IBillArchiveState, action: Models.IAction<actionsBillArchive.PERFORM_INPUT_MODAL_EXCHANGE_PAYLOAD>): State.IBillArchiveState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBillArchive.PERFORM_INPUT_MODAL_EXCHANGE)

        let result: State.IBillArchiveState = {
            ...state,
            inputModalExchange: action.payload.inputModalExchange,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBillArchive.PERFORM_INPUT_MODAL_EXCHANGE, 100, isDev)

        return result
    },

    [actionsBillArchive.PERFORM_INPUT_ARCHIVE_BILL]: (state: State.IBillArchiveState, action: Models.IAction<actionsBillArchive.PERFORM_INPUT_ARCHIVE_BILL_PAYLOAD>): State.IBillArchiveState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBillArchive.PERFORM_INPUT_ARCHIVE_BILL)

        let result: State.IBillArchiveState = {
            ...state,
            inputArchiveBill: action.payload.inputArchiveBill,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBillArchive.PERFORM_INPUT_ARCHIVE_BILL, 100, isDev)

        return result
    },

    [actionsBillArchive.PERFORM_CONTAINER_INIT]: (state: State.IBillArchiveState, action: Models.IAction<actionsBillArchive.PERFORM_CONTAINER_INIT_PAYLOAD>): State.IBillArchiveState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBillArchive.PERFORM_CONTAINER_INIT)

        let result: State.IBillArchiveState = {
            ...ModelsBillArchive.initialState.state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBillArchive.PERFORM_CONTAINER_INIT, 100, isDev)

        return result
    },

}, ModelsBillArchive.initialState.state)

export default reducerAuthorized
