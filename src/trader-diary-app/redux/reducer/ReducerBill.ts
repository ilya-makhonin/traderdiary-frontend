/**
 * Reducer of Bill container.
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

import * as actionsBill from '../action/ActionBill'
import * as ModelsBill from '../../models/ModelsBill'

import {
    concatePositionTotalData,
    createPositionTotalData,
    updatePositionTotalData,
    deletePositionTotalData,

    concateExchangeTotalData,
    createExchangeTotalData,
    updateExchangeTotalData,
} from '../../common/Util'

const isDev: boolean = Config.getIsDevelopmentMode()

const handleActionsCustom = handleActions as any

const reducerAuthorized = handleActionsCustom({

    [actionsBill.PERFORM_INPUT_NEW_POSITION_ROW]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_INPUT_FILE_LIST_CREATE_ROW_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_INPUT_NEW_POSITION_ROW)

        let result: State.IBillState = {
            ...state,
            inputNewPositionRow: action.payload.inputNewPositionRow,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_INPUT_NEW_POSITION_ROW, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_INPUT_FILE_LIST_FOR_UPLOAD]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_INPUT_FILE_LIST_FOR_UPLOAD_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_INPUT_FILE_LIST_FOR_UPLOAD)

        let result: State.IBillState = {
            ...state,
            inputFileListForUpload: action.payload.inputFileListForUpload,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_INPUT_FILE_LIST_FOR_UPLOAD, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_INPUT_UPLOADED_FILE_LIST]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_INPUT_UPLOADED_FILE_LIST_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_INPUT_UPLOADED_FILE_LIST)

        let result: State.IBillState = {
            ...state,
            inputUploadedFileList: action.payload.inputUploadedFileList,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_INPUT_UPLOADED_FILE_LIST, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_INPUT_POSITION_ROW]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_INPUT_POSITION_ROW_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_INPUT_POSITION_ROW)

        let result: State.IBillState = {
            ...state,
            inputPositionRow: action.payload.inputPositionRow,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_INPUT_POSITION_ROW, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_INPUT_NEW_EXCHANGE_ROW]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_INPUT_NEW_EXCHANGE_ROW_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_INPUT_NEW_EXCHANGE_ROW)

        let result: State.IBillState = {
            ...state,
            inputNewExchangeRow: action.payload.inputNewExchangeRow,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_INPUT_NEW_EXCHANGE_ROW, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_INPUT_EXCHANGE_ROW]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_INPUT_EXCHANGE_ROW_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_INPUT_EXCHANGE_ROW)

        let result: State.IBillState = {
            ...state,
            inputExchangeRow: action.payload.inputExchangeRow,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_INPUT_EXCHANGE_ROW, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_POSITION_TOTAL_DATA]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_POSITION_TOTAL_DATA_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_POSITION_TOTAL_DATA)

        let result: State.IBillState = {
            ...state,
            positionTotalData: concatePositionTotalData(state, action.payload.newPositionTotalData),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_POSITION_TOTAL_DATA, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_POSITION_TOTAL_DATA_CREATE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_POSITION_TOTAL_DATA_CREATE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_POSITION_TOTAL_DATA_CREATE)

        let result: State.IBillState = {
            ...state,
            positionTotalData: createPositionTotalData(state, action.payload.newPositionTotalDataCreate),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_POSITION_TOTAL_DATA_CREATE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_POSITION_TOTAL_DATA_UPDATE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_POSITION_TOTAL_DATA_UPDATE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_POSITION_TOTAL_DATA_UPDATE)

        let result: State.IBillState = {
            ...state,
            positionTotalData: updatePositionTotalData(state, action.payload.newPositionTotalDataUpdate),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_POSITION_TOTAL_DATA_UPDATE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_POSITION_TOTAL_DATA_DELETE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_POSITION_TOTAL_DATA_DELETE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_POSITION_TOTAL_DATA_DELETE)

        let result: State.IBillState = {
            ...state,
            positionTotalData: deletePositionTotalData(state, action.payload.newPositionTotalDataDelete),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_POSITION_TOTAL_DATA_DELETE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_EXCHANGE_TOTAL_DATA]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_EXCHANGE_TOTAL_DATA_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_EXCHANGE_TOTAL_DATA)

        let result: State.IBillState = {
            ...state,
            exchangeTotalData: concateExchangeTotalData(
                state,
                action.payload.newExchangeTotalData,
            ),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_EXCHANGE_TOTAL_DATA, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_EXCHANGE_TOTAL_DATA_RESET]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_EXCHANGE_TOTAL_DATA_RESET_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_EXCHANGE_TOTAL_DATA_RESET)

        let result: State.IBillState = {
            ...state,
            exchangeTotalData: null,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_EXCHANGE_TOTAL_DATA_RESET, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_EXCHANGE_TOTAL_DATA_CREATE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_EXCHANGE_TOTAL_DATA_CREATE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_EXCHANGE_TOTAL_DATA_CREATE)

        let result: State.IBillState = {
            ...state,
            exchangeTotalData: createExchangeTotalData(
                state,
                action.payload.newExchangeTotalDataCreate,
            ),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_EXCHANGE_TOTAL_DATA_CREATE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_EXCHANGE_TOTAL_DATA_UPDATE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_EXCHANGE_TOTAL_DATA_UPDATE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_EXCHANGE_TOTAL_DATA_UPDATE)

        let result: State.IBillState = {
            ...state,
            exchangeTotalData: updateExchangeTotalData(
                state,
                action.payload.newExchangeTotalDataUpdate,
            ),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_EXCHANGE_TOTAL_DATA_UPDATE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_POST_EXCHANGE_CREATE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_POST_EXCHANGE_CREATE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_POST_EXCHANGE_CREATE)

        let result: State.IBillState = {
            ...state,
            exchangeCreate: {
                ...state.exchangeCreate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_POST_EXCHANGE_CREATE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_POST_EXCHANGE_CREATE_SUCCESS]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_POST_EXCHANGE_CREATE_SUCCESS_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_POST_EXCHANGE_CREATE_SUCCESS)

        let result: State.IBillState = {
            ...state,
            exchangeCreate: {
                ...state.exchangeCreate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_POST_EXCHANGE_CREATE_SUCCESS, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_POST_EXCHANGE_CREATE_FAILURE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_POST_EXCHANGE_CREATE_FAILURE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_POST_EXCHANGE_CREATE_FAILURE)

        let result: State.IBillState = {
            ...state,
            exchangeCreate: {
                ...state.exchangeCreate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_POST_EXCHANGE_CREATE_FAILURE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_GET_EXCHANGE_ITEM]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_GET_EXCHANGE_ITEM_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_GET_EXCHANGE_ITEM)

        let result: State.IBillState = {
            ...state,
            exchangeItem: {
                ...state.exchangeItem,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_GET_EXCHANGE_ITEM, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_GET_EXCHANGE_ITEM_SUCCESS]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_GET_EXCHANGE_ITEM_SUCCESS_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_GET_EXCHANGE_ITEM_SUCCESS)

        let result: State.IBillState = {
            ...state,
            exchangeItem: {
                ...state.exchangeItem,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_GET_EXCHANGE_ITEM_SUCCESS, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_GET_EXCHANGE_ITEM_FAILURE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_GET_EXCHANGE_ITEM_FAILURE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_GET_EXCHANGE_ITEM_FAILURE)

        let result: State.IBillState = {
            ...state,
            exchangeItem: {
                ...state.exchangeItem,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_GET_EXCHANGE_ITEM_FAILURE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_PUT_EXCHANGE_UPDATE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_PUT_EXCHANGE_UPDATE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_PUT_EXCHANGE_UPDATE)

        let result: State.IBillState = {
            ...state,
            exchangeUpdate: {
                ...state.exchangeUpdate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_PUT_EXCHANGE_UPDATE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_PUT_EXCHANGE_UPDATE_SUCCESS]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_PUT_EXCHANGE_UPDATE_SUCCESS_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_PUT_EXCHANGE_UPDATE_SUCCESS)

        let result: State.IBillState = {
            ...state,
            exchangeUpdate: {
                ...state.exchangeUpdate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_PUT_EXCHANGE_UPDATE_SUCCESS, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_PUT_EXCHANGE_UPDATE_FAILURE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_PUT_EXCHANGE_UPDATE_FAILURE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_PUT_EXCHANGE_UPDATE_FAILURE)

        let result: State.IBillState = {
            ...state,
            exchangeUpdate: {
                ...state.exchangeUpdate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_PUT_EXCHANGE_UPDATE_FAILURE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_DELETE_EXCHANGE_DELETE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_DELETE_EXCHANGE_DELETE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_DELETE_EXCHANGE_DELETE)

        let result: State.IBillState = {
            ...state,
            exchangeDelete: {
                ...state.exchangeDelete,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_DELETE_EXCHANGE_DELETE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_DELETE_EXCHANGE_DELETE_SUCCESS]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_DELETE_EXCHANGE_DELETE_SUCCESS_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_DELETE_EXCHANGE_DELETE_SUCCESS)

        let result: State.IBillState = {
            ...state,
            exchangeDelete: {
                ...state.exchangeDelete,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_DELETE_EXCHANGE_DELETE_SUCCESS, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_DELETE_EXCHANGE_DELETE_FAILURE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_DELETE_EXCHANGE_DELETE_FAILURE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_DELETE_EXCHANGE_DELETE_FAILURE)

        let result: State.IBillState = {
            ...state,
            exchangeDelete: {
                ...state.exchangeDelete,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_DELETE_EXCHANGE_DELETE_FAILURE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_GET_POSITION_LIST]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_GET_POSITION_LIST_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_GET_POSITION_LIST)

        let result: State.IBillState = {
            ...state,
            positionList: {
                ...state.positionList,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_GET_POSITION_LIST, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_GET_POSITION_LIST_SUCCESS]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_GET_POSITION_LIST_SUCCESS_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_GET_POSITION_LIST_SUCCESS)

        let result: State.IBillState = {
            ...state,
            positionList: {
                ...state.positionList,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_GET_POSITION_LIST_SUCCESS, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_GET_POSITION_LIST_FAILURE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_GET_POSITION_LIST_FAILURE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_GET_POSITION_LIST_FAILURE)

        let result: State.IBillState = {
            ...state,
            positionList: {
                ...state.positionList,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_GET_POSITION_LIST_FAILURE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_POST_POSITION_CREATE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_POST_POSITION_CREATE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_POST_POSITION_CREATE)

        let result: State.IBillState = {
            ...state,
            positionCreate: {
                ...state.positionCreate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_POST_POSITION_CREATE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_POST_POSITION_CREATE_SUCCESS]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_POST_POSITION_CREATE_SUCCESS_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_POST_POSITION_CREATE_SUCCESS)

        let result: State.IBillState = {
            ...state,
            positionCreate: {
                ...state.positionCreate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_POST_POSITION_CREATE_SUCCESS, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_POST_POSITION_CREATE_FAILURE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_POST_POSITION_CREATE_FAILURE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_POST_POSITION_CREATE_FAILURE)

        let result: State.IBillState = {
            ...state,
            positionCreate: {
                ...state.positionCreate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_POST_POSITION_CREATE_FAILURE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_GET_POSITION_ITEM]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_GET_POSITION_ITEM_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_GET_POSITION_ITEM)

        let result: State.IBillState = {
            ...state,
            positionItem: {
                ...state.positionItem,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_GET_POSITION_ITEM, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_GET_POSITION_ITEM_SUCCESS]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_GET_POSITION_ITEM_SUCCESS_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_GET_POSITION_ITEM_SUCCESS)

        let result: State.IBillState = {
            ...state,
            positionItem: {
                ...state.positionItem,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_GET_POSITION_ITEM_SUCCESS, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_GET_POSITION_ITEM_FAILURE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_GET_POSITION_ITEM_FAILURE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_GET_POSITION_ITEM_FAILURE)

        let result: State.IBillState = {
            ...state,
            positionItem: {
                ...state.positionItem,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_GET_POSITION_ITEM_FAILURE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_PUT_POSITION_UPDATE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_PUT_POSITION_UPDATE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_PUT_POSITION_UPDATE)

        let result: State.IBillState = {
            ...state,
            positionUpdate: {
                ...state.positionUpdate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_PUT_POSITION_UPDATE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_PUT_POSITION_UPDATE_SUCCESS]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_PUT_POSITION_UPDATE_SUCCESS_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_PUT_POSITION_UPDATE_SUCCESS)

        let result: State.IBillState = {
            ...state,
            positionUpdate: {
                ...state.positionUpdate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_PUT_POSITION_UPDATE_SUCCESS, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_PUT_POSITION_UPDATE_FAILURE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_PUT_POSITION_UPDATE_FAILURE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_PUT_POSITION_UPDATE_FAILURE)

        let result: State.IBillState = {
            ...state,
            positionUpdate: {
                ...state.positionUpdate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_PUT_POSITION_UPDATE_FAILURE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_DELETE_POSITION_DELETE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_DELETE_POSITION_DELETE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_DELETE_POSITION_DELETE)

        let result: State.IBillState = {
            ...state,
            positionDelete: {
                ...state.positionDelete,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_DELETE_POSITION_DELETE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_DELETE_POSITION_DELETE_SUCCESS]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_DELETE_POSITION_DELETE_SUCCESS_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_DELETE_POSITION_DELETE_SUCCESS)

        let result: State.IBillState = {
            ...state,
            positionDelete: {
                ...state.positionDelete,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_DELETE_POSITION_DELETE_SUCCESS, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_DELETE_POSITION_DELETE_FAILURE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_DELETE_POSITION_DELETE_FAILURE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_DELETE_POSITION_DELETE_FAILURE)

        let result: State.IBillState = {
            ...state,
            positionDelete: {
                ...state.positionDelete,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_DELETE_POSITION_DELETE_FAILURE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_GET_FILE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_GET_FILE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_GET_FILE)

        let result: State.IBillState = {
            ...state,
            file: {
                ...state.file,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_GET_FILE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_GET_FILE_SUCCESS]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_GET_FILE_SUCCESS_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_GET_FILE_SUCCESS)

        let result: State.IBillState = {
            ...state,
            file: {
                ...state.file,
                phase: 'Success',
                date: new Date(),
                data: action.payload.file,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_GET_FILE_SUCCESS, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_GET_FILE_FAILURE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_GET_FILE_FAILURE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_GET_FILE_FAILURE)

        let result: State.IBillState = {
            ...state,
            file: {
                ...state.file,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_GET_FILE_FAILURE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_POST_FILE_UPLOAD]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_POST_FILE_UPLOAD_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_POST_FILE_UPLOAD)

        let result: State.IBillState = {
            ...state,
            fileCreate: {
                ...state.fileCreate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_POST_FILE_UPLOAD, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS)

        let result: State.IBillState = {
            ...state,
            fileCreate: {
                ...state.fileCreate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileItem,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_POST_FILE_UPLOAD_FAILURE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_POST_FILE_UPLOAD_FAILURE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_POST_FILE_UPLOAD_FAILURE)

        let result: State.IBillState = {
            ...state,
            fileCreate: {
                ...state.fileCreate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_POST_FILE_UPLOAD_FAILURE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_POST_FILE_LIST_UPLOAD]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_POST_FILE_LIST_UPLOAD_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_POST_FILE_LIST_UPLOAD)

        let result: State.IBillState = {
            ...state,
            fileListCreate: {
                ...state.fileListCreate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_POST_FILE_LIST_UPLOAD, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS)

        let result: State.IBillState = {
            ...state,
            fileListCreate: {
                ...state.fileListCreate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileListUploaded,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE)

        let result: State.IBillState = {
            ...state,
            fileListCreate: {
                ...state.fileListCreate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_GET_FILE_INFO]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_GET_FILE_INFO_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_GET_FILE_INFO)

        let result: State.IBillState = {
            ...state,
            fileInfo: {
                ...state.fileInfo,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_GET_FILE_INFO, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_GET_FILE_INFO_SUCCESS]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_GET_FILE_INFO_SUCCESS_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_GET_FILE_INFO_SUCCESS)

        let result: State.IBillState = {
            ...state,
            fileInfo: {
                ...state.fileInfo,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileItem,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_GET_FILE_INFO_SUCCESS, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_GET_FILE_INFO_FAILURE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_GET_FILE_INFO_FAILURE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_GET_FILE_INFO_FAILURE)

        let result: State.IBillState = {
            ...state,
            fileInfo: {
                ...state.fileInfo,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_GET_FILE_INFO_FAILURE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_PUT_FILE_UPDATE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_PUT_FILE_UPDATE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_PUT_FILE_UPDATE)

        let result: State.IBillState = {
            ...state,
            fileUpdate: {
                ...state.fileUpdate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_PUT_FILE_UPDATE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS)

        let result: State.IBillState = {
            ...state,
            fileUpdate: {
                ...state.fileUpdate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileItem,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_PUT_FILE_UPDATE_FAILURE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_PUT_FILE_UPDATE_FAILURE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_PUT_FILE_UPDATE_FAILURE)

        let result: State.IBillState = {
            ...state,
            fileUpdate: {
                ...state.fileUpdate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_PUT_FILE_UPDATE_FAILURE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_DELETE_FILE_DELETE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_DELETE_FILE_DELETE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_DELETE_FILE_DELETE)

        let result: State.IBillState = {
            ...state,
            fileDelete: {
                ...state.fileDelete,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_DELETE_FILE_DELETE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS)

        let result: State.IBillState = {
            ...state,
            fileDelete: {
                ...state.fileDelete,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileItem,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_DELETE_FILE_DELETE_FAILURE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_DELETE_FILE_DELETE_FAILURE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_DELETE_FILE_DELETE_FAILURE)

        let result: State.IBillState = {
            ...state,
            fileDelete: {
                ...state.fileDelete,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_DELETE_FILE_DELETE_FAILURE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_INPUT_MODAL_EXCHANGE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_INPUT_MODAL_EXCHANGE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_INPUT_MODAL_EXCHANGE)

        let result: State.IBillState = {
            ...state,
            inputModalExchange: action.payload.inputModalExchange,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_INPUT_MODAL_EXCHANGE, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_INPUT_MODAL_ON]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_INPUT_MODAL_ON_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_INPUT_MODAL_ON)

        let result: State.IBillState = {
            ...state,
            inputModal: action.payload.inputModal,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_INPUT_MODAL_ON, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_INPUT_MODAL_OFF]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_INPUT_MODAL_OFF_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_INPUT_MODAL_OFF)

        let result: State.IBillState = {
            ...state,
            inputModal: action.payload.inputModal,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_INPUT_MODAL_OFF, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_INPUT_EMPTY_EXCHANGE_LIST]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_INPUT_EMPTY_EXCHANGE_LIST_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_INPUT_EMPTY_EXCHANGE_LIST)

        let result: State.IBillState = {
            ...state,
            inputEmptyExchangeList: action.payload.inputEmptyExchangeList,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_INPUT_EMPTY_EXCHANGE_LIST, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CONTAINER_INIT]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CONTAINER_INIT_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CONTAINER_INIT)

        let result: State.IBillState = {
            ...ModelsBill.initialState.state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CONTAINER_INIT, 100, isDev)

        return result
    },

}, ModelsBill.initialState.state)

export default reducerAuthorized
