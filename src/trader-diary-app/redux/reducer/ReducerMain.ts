/**
 * Reducer of Main container.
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

import * as actionsMain from '../action/ActionMain'
import * as ModelsMain from '../../models/ModelsMain'

const isDev: boolean = Config.getIsDevelopmentMode()

const handleActionsCustom = handleActions as any

const reducerAuthorized = handleActionsCustom({

    [actionsMain.PERFORM_INPUT_MAIN_GOAL]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_INPUT_MAIN_GOAL_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_INPUT_MAIN_GOAL)

        let result: State.IMainState = {
            ...state,
            inputMainGoal: action.payload.goal,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_INPUT_MAIN_GOAL, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_INPUT_MAIN_IMAGE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_INPUT_MAIN_IMAGE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_INPUT_MAIN_IMAGE)

        let result: State.IMainState = {
            ...state,
            inputMainImage: action.payload.image,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_INPUT_MAIN_IMAGE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_INPUT_NEW_BILL_NAME]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_INPUT_NEW_BILL_NAME_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_INPUT_NEW_BILL_NAME)

        let result: State.IMainState = {
            ...state,
            inputNewBillName: action.payload.billName,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_INPUT_NEW_BILL_NAME, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_INPUT_BILL_NAME_EDIT]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_INPUT_BILL_NAME_EDIT_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_INPUT_BILL_NAME_EDIT)

        let result: State.IMainState = {
            ...state,
            inputBillNameEdit: action.payload.billName,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_INPUT_BILL_NAME_EDIT, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_INPUT_MAIN_GOAL_EDIT_ON]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_INPUT_MAIN_GOAL_EDIT_ON_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_INPUT_MAIN_GOAL_EDIT_ON)

        let result: State.IMainState = {
            ...state,
            inputMainGoalEdit: action.payload.inputMainGoalEdit,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_INPUT_MAIN_GOAL_EDIT_ON, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_INPUT_MAIN_GOAL_EDIT_OFF]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_INPUT_MAIN_GOAL_EDIT_OFF_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_INPUT_MAIN_GOAL_EDIT_OFF)

        let result: State.IMainState = {
            ...state,
            inputMainGoalEdit: action.payload.inputMainGoalEdit,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_INPUT_MAIN_GOAL_EDIT_OFF, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_INPUT_NEW_BILL_ON]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_INPUT_NEW_BILL_ON_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_INPUT_NEW_BILL_ON)

        let result: State.IMainState = {
            ...state,
            inputNewBill: action.payload.inputNewBill,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_INPUT_NEW_BILL_ON, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_INPUT_NEW_BILL_OFF]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_INPUT_NEW_BILL_OFF_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_INPUT_NEW_BILL_OFF)

        let result: State.IMainState = {
            ...state,
            inputNewBill: action.payload.inputNewBill,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_INPUT_NEW_BILL_OFF, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_INPUT_BILL_DELETE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_INPUT_BILL_DELETE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_INPUT_BILL_DELETE)

        let result: State.IMainState = {
            ...state,
            inputBillDelete: action.payload.inputBillDelete,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_INPUT_BILL_DELETE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_GET_PRIMARY_TARGET]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_GET_PRIMARY_TARGET_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_GET_PRIMARY_TARGET)

        let result: State.IMainState = {
            ...state,
            primaryTarget: {
                ...state.primaryTarget,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_GET_PRIMARY_TARGET, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_GET_PRIMARY_TARGET_SUCCESS]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_GET_PRIMARY_TARGET_SUCCESS_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_GET_PRIMARY_TARGET_SUCCESS)

        let result: State.IMainState = {
            ...state,
            primaryTarget: {
                ...state.primaryTarget,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_GET_PRIMARY_TARGET_SUCCESS, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_GET_PRIMARY_TARGET_FAILURE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_GET_PRIMARY_TARGET_FAILURE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_GET_PRIMARY_TARGET_FAILURE)

        let result: State.IMainState = {
            ...state,
            primaryTarget: {
                ...state.primaryTarget,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_GET_PRIMARY_TARGET_FAILURE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_POST_PRIMARY_TARGET_CREATE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_POST_PRIMARY_TARGET_CREATE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_POST_PRIMARY_TARGET_CREATE)

        let result: State.IMainState = {
            ...state,
            primaryTargetCreate: {
                ...state.primaryTargetCreate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_POST_PRIMARY_TARGET_CREATE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_POST_PRIMARY_TARGET_CREATE_SUCCESS]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_POST_PRIMARY_TARGET_CREATE_SUCCESS_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_POST_PRIMARY_TARGET_CREATE_SUCCESS)

        let result: State.IMainState = {
            ...state,
            primaryTargetCreate: {
                ...state.primaryTargetCreate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_POST_PRIMARY_TARGET_CREATE_SUCCESS, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_POST_PRIMARY_TARGET_CREATE_FAILURE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_POST_PRIMARY_TARGET_CREATE_FAILURE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_POST_PRIMARY_TARGET_CREATE_FAILURE)

        let result: State.IMainState = {
            ...state,
            primaryTargetCreate: {
                ...state.primaryTargetCreate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_POST_PRIMARY_TARGET_CREATE_FAILURE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_GET_BILL_LIST]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_GET_BILL_LIST_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_GET_BILL_LIST)

        let result: State.IMainState = {
            ...state,
            billList: {
                ...state.billList,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_GET_BILL_LIST, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_GET_BILL_LIST_SUCCESS]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_GET_BILL_LIST_SUCCESS_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_GET_BILL_LIST_SUCCESS)

        let result: State.IMainState = {
            ...state,
            billList: {
                ...state.billList,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_GET_BILL_LIST_SUCCESS, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_GET_BILL_LIST_FAILURE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_GET_BILL_LIST_FAILURE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_GET_BILL_LIST_FAILURE)

        let result: State.IMainState = {
            ...state,
            billList: {
                ...state.billList,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_GET_BILL_LIST_FAILURE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_POST_BILL_CREATE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_POST_BILL_CREATE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_POST_BILL_CREATE)

        let result: State.IMainState = {
            ...state,
            billCreate: {
                ...state.billCreate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_POST_BILL_CREATE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_POST_BILL_CREATE_SUCCESS]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_POST_BILL_CREATE_SUCCESS_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_POST_BILL_CREATE_SUCCESS)

        let result: State.IMainState = {
            ...state,
            billCreate: {
                ...state.billCreate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_POST_BILL_CREATE_SUCCESS, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_POST_BILL_CREATE_FAILURE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_POST_BILL_CREATE_FAILURE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_POST_BILL_CREATE_FAILURE)

        let result: State.IMainState = {
            ...state,
            billCreate: {
                ...state.billCreate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_POST_BILL_CREATE_FAILURE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_GET_BILL_ITEM]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_GET_BILL_ITEM_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_GET_BILL_ITEM)

        let result: State.IMainState = {
            ...state,
            billItem: {
                ...state.billItem,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_GET_BILL_ITEM, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_GET_BILL_ITEM_SUCCESS]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_GET_BILL_ITEM_SUCCESS_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_GET_BILL_ITEM_SUCCESS)

        let result: State.IMainState = {
            ...state,
            billItem: {
                ...state.billItem,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_GET_BILL_ITEM_SUCCESS, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_GET_BILL_ITEM_FAILURE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_GET_BILL_ITEM_FAILURE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_GET_BILL_ITEM_FAILURE)

        let result: State.IMainState = {
            ...state,
            billItem: {
                ...state.billItem,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_GET_BILL_ITEM_FAILURE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_PUT_BILL_UPDATE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_PUT_BILL_UPDATE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_PUT_BILL_UPDATE)

        let result: State.IMainState = {
            ...state,
            billUpdate: {
                ...state.billUpdate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_PUT_BILL_UPDATE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_PUT_BILL_UPDATE_SUCCESS]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_PUT_BILL_UPDATE_SUCCESS_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_PUT_BILL_UPDATE_SUCCESS)

        let result: State.IMainState = {
            ...state,
            billUpdate: {
                ...state.billUpdate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_PUT_BILL_UPDATE_SUCCESS, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_PUT_BILL_UPDATE_FAILURE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_PUT_BILL_UPDATE_FAILURE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_PUT_BILL_UPDATE_FAILURE)

        let result: State.IMainState = {
            ...state,
            billUpdate: {
                ...state.billUpdate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_PUT_BILL_UPDATE_FAILURE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_DELETE_BILL_DELETE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_DELETE_BILL_DELETE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_DELETE_BILL_DELETE)

        let result: State.IMainState = {
            ...state,
            billDelete: {
                ...state.billDelete,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_DELETE_BILL_DELETE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_DELETE_BILL_DELETE_SUCCESS]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_DELETE_BILL_DELETE_SUCCESS_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_DELETE_BILL_DELETE_SUCCESS)

        let result: State.IMainState = {
            ...state,
            billDelete: {
                ...state.billDelete,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_DELETE_BILL_DELETE_SUCCESS, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_DELETE_BILL_DELETE_FAILURE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_DELETE_BILL_DELETE_FAILURE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_DELETE_BILL_DELETE_FAILURE)

        let result: State.IMainState = {
            ...state,
            billDelete: {
                ...state.billDelete,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_DELETE_BILL_DELETE_FAILURE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_GET_FILE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_GET_FILE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_GET_FILE)

        let result: State.IMainState = {
            ...state,
            file: {
                ...state.file,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_GET_FILE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_GET_FILE_SUCCESS]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_GET_FILE_SUCCESS_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_GET_FILE_SUCCESS)

        let result: State.IMainState = {
            ...state,
            file: {
                ...state.file,
                phase: 'Success',
                date: new Date(),
                data: action.payload.file,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_GET_FILE_SUCCESS, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_GET_FILE_FAILURE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_GET_FILE_FAILURE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_GET_FILE_FAILURE)

        let result: State.IMainState = {
            ...state,
            file: {
                ...state.file,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_GET_FILE_FAILURE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_POST_FILE_UPLOAD]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_POST_FILE_UPLOAD_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_POST_FILE_UPLOAD)

        let result: State.IMainState = {
            ...state,
            fileCreate: {
                ...state.fileCreate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_POST_FILE_UPLOAD, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS)

        let result: State.IMainState = {
            ...state,
            fileCreate: {
                ...state.fileCreate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileItem,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_POST_FILE_UPLOAD_FAILURE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_POST_FILE_UPLOAD_FAILURE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_POST_FILE_UPLOAD_FAILURE)

        let result: State.IMainState = {
            ...state,
            fileCreate: {
                ...state.fileCreate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_POST_FILE_UPLOAD_FAILURE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_GET_FILE_INFO]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_GET_FILE_INFO_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_GET_FILE_INFO)

        let result: State.IMainState = {
            ...state,
            fileInfo: {
                ...state.fileInfo,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_GET_FILE_INFO, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_GET_FILE_INFO_SUCCESS]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_GET_FILE_INFO_SUCCESS_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_GET_FILE_INFO_SUCCESS)

        let result: State.IMainState = {
            ...state,
            fileInfo: {
                ...state.fileInfo,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileItem,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_GET_FILE_INFO_SUCCESS, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_GET_FILE_INFO_FAILURE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_GET_FILE_INFO_FAILURE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_GET_FILE_INFO_FAILURE)

        let result: State.IMainState = {
            ...state,
            fileInfo: {
                ...state.fileInfo,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_GET_FILE_INFO_FAILURE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_PUT_FILE_UPDATE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_PUT_FILE_UPDATE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_PUT_FILE_UPDATE)

        let result: State.IMainState = {
            ...state,
            fileUpdate: {
                ...state.fileUpdate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_PUT_FILE_UPDATE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS)

        let result: State.IMainState = {
            ...state,
            fileUpdate: {
                ...state.fileUpdate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileItem,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_PUT_FILE_UPDATE_FAILURE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_PUT_FILE_UPDATE_FAILURE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_PUT_FILE_UPDATE_FAILURE)

        let result: State.IMainState = {
            ...state,
            fileUpdate: {
                ...state.fileUpdate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_PUT_FILE_UPDATE_FAILURE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_DELETE_FILE_DELETE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_DELETE_FILE_DELETE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_DELETE_FILE_DELETE)

        let result: State.IMainState = {
            ...state,
            fileDelete: {
                ...state.fileDelete,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_DELETE_FILE_DELETE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS)

        let result: State.IMainState = {
            ...state,
            fileDelete: {
                ...state.fileDelete,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileItem,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CALL_DELETE_FILE_DELETE_FAILURE]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CALL_DELETE_FILE_DELETE_FAILURE_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CALL_DELETE_FILE_DELETE_FAILURE)

        let result: State.IMainState = {
            ...state,
            fileDelete: {
                ...state.fileDelete,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CALL_DELETE_FILE_DELETE_FAILURE, 100, isDev)

        return result
    },

    [actionsMain.PERFORM_CONTAINER_INIT]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CONTAINER_INIT_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CONTAINER_INIT)

        let result: State.IMainState = {
            ...ModelsMain.initialState.state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CONTAINER_INIT, 100, isDev)

        return result
    },

}, ModelsMain.initialState.state)

export default reducerAuthorized
