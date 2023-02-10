/**
 * Reducer of Goal container.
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

import * as actionsGoal from '../action/ActionGoal'
import * as ModelsGoal from '../../models/ModelsGoal'

import {
    concateGoalTotalData,
    createGoalTotalData,
    updateGoalTotalData,
    deleteGoalTotalData,
} from '../../common/Util'

const isDev: boolean = Config.getIsDevelopmentMode()

const handleActionsCustom = handleActions as any

const reducerAuthorized = handleActionsCustom({

    [actionsGoal.PERFORM_INPUT_NEW_GOAL_ROW]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_INPUT_FILE_LIST_CREATE_ROW_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_INPUT_NEW_GOAL_ROW)

        let result: State.IGoalState = {
            ...state,
            inputNewGoalRow: action.payload.inputNewGoalRow,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_INPUT_NEW_GOAL_ROW, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_INPUT_FILE_LIST_FOR_UPLOAD]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_INPUT_FILE_LIST_FOR_UPLOAD_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_INPUT_FILE_LIST_FOR_UPLOAD)

        let result: State.IGoalState = {
            ...state,
            inputFileListForUpload: action.payload.inputFileListForUpload,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_INPUT_FILE_LIST_FOR_UPLOAD, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_INPUT_UPLOADED_FILE_LIST]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_INPUT_UPLOADED_FILE_LIST_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_INPUT_UPLOADED_FILE_LIST)

        let result: State.IGoalState = {
            ...state,
            inputUploadedFileList: action.payload.inputUploadedFileList,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_INPUT_UPLOADED_FILE_LIST, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_INPUT_GOAL_ROW]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_INPUT_GOAL_ROW_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_INPUT_GOAL_ROW)

        let result: State.IGoalState = {
            ...state,
            inputGoalRow: action.payload.inputGoalRow,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_INPUT_GOAL_ROW, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_GOAL_TOTAL_DATA]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_GOAL_TOTAL_DATA_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_GOAL_TOTAL_DATA)

        let result: State.IGoalState = {
            ...state,
            goalTotalData: concateGoalTotalData(state, action.payload.newGoalTotalData),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_GOAL_TOTAL_DATA, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_GOAL_TOTAL_DATA_CREATE]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_GOAL_TOTAL_DATA_CREATE_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_GOAL_TOTAL_DATA_CREATE)

        let result: State.IGoalState = {
            ...state,
            goalTotalData: createGoalTotalData(state, action.payload.newGoalTotalDataCreate),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_GOAL_TOTAL_DATA_CREATE, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_GOAL_TOTAL_DATA_UPDATE]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_GOAL_TOTAL_DATA_UPDATE_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_GOAL_TOTAL_DATA_UPDATE)

        let result: State.IGoalState = {
            ...state,
            goalTotalData: updateGoalTotalData(state, action.payload.newGoalTotalDataUpdate),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_GOAL_TOTAL_DATA_UPDATE, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_GOAL_TOTAL_DATA_DELETE]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_GOAL_TOTAL_DATA_DELETE_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_GOAL_TOTAL_DATA_DELETE)

        let result: State.IGoalState = {
            ...state,
            goalTotalData: deleteGoalTotalData(state, action.payload.newGoalTotalDataDelete),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_GOAL_TOTAL_DATA_DELETE, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_GET_GOAL_LIST]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_GET_GOAL_LIST_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_GOAL_LIST)

        let result: State.IGoalState = {
            ...state,
            goalList: {
                ...state.goalList,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_GOAL_LIST, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_GET_GOAL_LIST_SUCCESS]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_GET_GOAL_LIST_SUCCESS_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_GOAL_LIST_SUCCESS)

        let result: State.IGoalState = {
            ...state,
            goalList: {
                ...state.goalList,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_GOAL_LIST_SUCCESS, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_GET_GOAL_LIST_FAILURE]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_GET_GOAL_LIST_FAILURE_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_GOAL_LIST_FAILURE)

        let result: State.IGoalState = {
            ...state,
            goalList: {
                ...state.goalList,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_GOAL_LIST_FAILURE, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_POST_GOAL_CREATE]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_POST_GOAL_CREATE_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_POST_GOAL_CREATE)

        let result: State.IGoalState = {
            ...state,
            goalCreate: {
                ...state.goalCreate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_POST_GOAL_CREATE, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_POST_GOAL_CREATE_SUCCESS]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_POST_GOAL_CREATE_SUCCESS_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_POST_GOAL_CREATE_SUCCESS)

        let result: State.IGoalState = {
            ...state,
            goalCreate: {
                ...state.goalCreate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_POST_GOAL_CREATE_SUCCESS, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_POST_GOAL_CREATE_FAILURE]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_POST_GOAL_CREATE_FAILURE_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_POST_GOAL_CREATE_FAILURE)

        let result: State.IGoalState = {
            ...state,
            goalCreate: {
                ...state.goalCreate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_POST_GOAL_CREATE_FAILURE, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_GET_GOAL_ITEM]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_GET_GOAL_ITEM_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_GOAL_ITEM)

        let result: State.IGoalState = {
            ...state,
            goalItem: {
                ...state.goalItem,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_GOAL_ITEM, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_GET_GOAL_ITEM_SUCCESS]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_GET_GOAL_ITEM_SUCCESS_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_GOAL_ITEM_SUCCESS)

        let result: State.IGoalState = {
            ...state,
            goalItem: {
                ...state.goalItem,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_GOAL_ITEM_SUCCESS, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_GET_GOAL_ITEM_FAILURE]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_GET_GOAL_LIST_FAILURE_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_GOAL_ITEM_FAILURE)

        let result: State.IGoalState = {
            ...state,
            goalItem: {
                ...state.goalItem,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_GOAL_ITEM_FAILURE, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_PUT_GOAL_UPDATE]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_PUT_GOAL_UPDATE_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_PUT_GOAL_UPDATE)

        let result: State.IGoalState = {
            ...state,
            goalUpdate: {
                ...state.goalUpdate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_PUT_GOAL_UPDATE, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_PUT_GOAL_UPDATE_SUCCESS]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_PUT_GOAL_UPDATE_SUCCESS_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_PUT_GOAL_UPDATE_SUCCESS)

        let result: State.IGoalState = {
            ...state,
            goalUpdate: {
                ...state.goalUpdate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_PUT_GOAL_UPDATE_SUCCESS, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_PUT_GOAL_UPDATE_FAILURE]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_PUT_GOAL_UPDATE_FAILURE_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_PUT_GOAL_UPDATE_FAILURE)

        let result: State.IGoalState = {
            ...state,
            goalUpdate: {
                ...state.goalUpdate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_PUT_GOAL_UPDATE_FAILURE, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_DELETE_GOAL_DELETE]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_DELETE_GOAL_DELETE_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_DELETE_GOAL_DELETE)

        let result: State.IGoalState = {
            ...state,
            goalDelete: {
                ...state.goalDelete,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_DELETE_GOAL_DELETE, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_DELETE_GOAL_DELETE_SUCCESS]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_DELETE_GOAL_DELETE_SUCCESS_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_DELETE_GOAL_DELETE_SUCCESS)

        let result: State.IGoalState = {
            ...state,
            goalDelete: {
                ...state.goalDelete,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_DELETE_GOAL_DELETE_SUCCESS, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_DELETE_GOAL_DELETE_FAILURE]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_DELETE_GOAL_DELETE_FAILURE_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_DELETE_GOAL_DELETE_FAILURE)

        let result: State.IGoalState = {
            ...state,
            goalDelete: {
                ...state.goalDelete,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_DELETE_GOAL_DELETE_FAILURE, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_GET_FILE]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_GET_FILE_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_FILE)

        let result: State.IGoalState = {
            ...state,
            file: {
                ...state.file,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_FILE, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_GET_FILE_SUCCESS]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_GET_FILE_SUCCESS_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_FILE_SUCCESS)

        let result: State.IGoalState = {
            ...state,
            file: {
                ...state.file,
                phase: 'Success',
                date: new Date(),
                data: action.payload.file,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_FILE_SUCCESS, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_GET_FILE_FAILURE]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_GET_FILE_FAILURE_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_FILE_FAILURE)

        let result: State.IGoalState = {
            ...state,
            file: {
                ...state.file,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_FILE_FAILURE, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_POST_FILE_UPLOAD]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_POST_FILE_UPLOAD_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_POST_FILE_UPLOAD)

        let result: State.IGoalState = {
            ...state,
            fileCreate: {
                ...state.fileCreate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_POST_FILE_UPLOAD, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS)

        let result: State.IGoalState = {
            ...state,
            fileCreate: {
                ...state.fileCreate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileItem,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_POST_FILE_UPLOAD_FAILURE]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_POST_FILE_UPLOAD_FAILURE_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_POST_FILE_UPLOAD_FAILURE)

        let result: State.IGoalState = {
            ...state,
            fileCreate: {
                ...state.fileCreate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_POST_FILE_UPLOAD_FAILURE, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_POST_FILE_LIST_UPLOAD]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_POST_FILE_LIST_UPLOAD_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_POST_FILE_LIST_UPLOAD)

        let result: State.IGoalState = {
            ...state,
            fileListCreate: {
                ...state.fileListCreate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_POST_FILE_LIST_UPLOAD, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS)

        let result: State.IGoalState = {
            ...state,
            fileListCreate: {
                ...state.fileListCreate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileListUploaded,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE)

        let result: State.IGoalState = {
            ...state,
            fileListCreate: {
                ...state.fileListCreate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_GET_FILE_INFO]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_GET_FILE_INFO_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_FILE_INFO)

        let result: State.IGoalState = {
            ...state,
            fileInfo: {
                ...state.fileInfo,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_FILE_INFO, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_GET_FILE_INFO_SUCCESS]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_GET_FILE_INFO_SUCCESS_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_FILE_INFO_SUCCESS)

        let result: State.IGoalState = {
            ...state,
            fileInfo: {
                ...state.fileInfo,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileItem,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_FILE_INFO_SUCCESS, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_GET_FILE_INFO_FAILURE]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_GET_FILE_INFO_FAILURE_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_FILE_INFO_FAILURE)

        let result: State.IGoalState = {
            ...state,
            fileInfo: {
                ...state.fileInfo,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_GET_FILE_INFO_FAILURE, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_PUT_FILE_UPDATE]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_PUT_FILE_UPDATE_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_PUT_FILE_UPDATE)

        let result: State.IGoalState = {
            ...state,
            fileUpdate: {
                ...state.fileUpdate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_PUT_FILE_UPDATE, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS)

        let result: State.IGoalState = {
            ...state,
            fileUpdate: {
                ...state.fileUpdate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileItem,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_PUT_FILE_UPDATE_FAILURE]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_PUT_FILE_UPDATE_FAILURE_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_PUT_FILE_UPDATE_FAILURE)

        let result: State.IGoalState = {
            ...state,
            fileUpdate: {
                ...state.fileUpdate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_PUT_FILE_UPDATE_FAILURE, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_DELETE_FILE_DELETE]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_DELETE_FILE_DELETE_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_DELETE_FILE_DELETE)

        let result: State.IGoalState = {
            ...state,
            fileDelete: {
                ...state.fileDelete,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_DELETE_FILE_DELETE, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS)

        let result: State.IGoalState = {
            ...state,
            fileDelete: {
                ...state.fileDelete,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileItem,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CALL_DELETE_FILE_DELETE_FAILURE]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CALL_DELETE_FILE_DELETE_FAILURE_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CALL_DELETE_FILE_DELETE_FAILURE)

        let result: State.IGoalState = {
            ...state,
            fileDelete: {
                ...state.fileDelete,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CALL_DELETE_FILE_DELETE_FAILURE, 100, isDev)

        return result
    },

    [actionsGoal.PERFORM_CONTAINER_INIT]: (state: State.IGoalState, action: Models.IAction<actionsGoal.PERFORM_CONTAINER_INIT_PAYLOAD>): State.IGoalState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsGoal.PERFORM_CONTAINER_INIT)

        let result: State.IGoalState = {
            ...ModelsGoal.initialState.state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsGoal.PERFORM_CONTAINER_INIT, 100, isDev)

        return result
    },

}, ModelsGoal.initialState.state)

export default reducerAuthorized
