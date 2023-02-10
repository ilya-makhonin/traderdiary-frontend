/**
 * Reducer of Watch container.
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

import * as actionsWatch from '../action/ActionWatch'
import * as ModelsWatch from '../../models/ModelsWatch'

import {
    concateWatchTotalData,
    createWatchTotalData,
    updateWatchTotalData,
    deleteWatchTotalData,
} from '../../common/Util'

const isDev: boolean = Config.getIsDevelopmentMode()

const handleActionsCustom = handleActions as any

const reducerAuthorized = handleActionsCustom({

    [actionsWatch.PERFORM_INPUT_NEW_WATCH_ROW]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_INPUT_NEW_WATCH_ROW_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_INPUT_NEW_WATCH_ROW)

        let result: State.IWatchState = {
            ...state,
            inputNewWatchRow: action.payload.inputNewWatchRow,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_INPUT_NEW_WATCH_ROW, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_INPUT_FILE_LIST_FOR_UPLOAD]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_INPUT_FILE_LIST_FOR_UPLOAD_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_INPUT_FILE_LIST_FOR_UPLOAD)

        let result: State.IWatchState = {
            ...state,
            inputFileListForUpload: action.payload.inputFileListForUpload,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_INPUT_FILE_LIST_FOR_UPLOAD, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_INPUT_UPLOADED_FILE_LIST]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_INPUT_UPLOADED_FILE_LIST_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_INPUT_UPLOADED_FILE_LIST)

        let result: State.IWatchState = {
            ...state,
            inputUploadedFileList: action.payload.inputUploadedFileList,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_INPUT_UPLOADED_FILE_LIST, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_INPUT_WATCH_ROW]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_INPUT_WATCH_ROW_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_INPUT_WATCH_ROW)

        let result: State.IWatchState = {
            ...state,
            inputWatchRow: action.payload.inputWatchRow,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_INPUT_WATCH_ROW, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_WATCH_TOTAL_DATA]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_WATCH_TOTAL_DATA_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_WATCH_TOTAL_DATA)

        let result: State.IWatchState = {
            ...state,
            watchTotalData: concateWatchTotalData(state, action.payload.newWatchTotalData),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_WATCH_TOTAL_DATA, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_WATCH_TOTAL_DATA_CREATE]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_WATCH_TOTAL_DATA_CREATE_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_WATCH_TOTAL_DATA_CREATE)

        let result: State.IWatchState = {
            ...state,
            watchTotalData: createWatchTotalData(state, action.payload.newWatchTotalDataCreate),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_WATCH_TOTAL_DATA_CREATE, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_WATCH_TOTAL_DATA_UPDATE]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_WATCH_TOTAL_DATA_UPDATE_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_WATCH_TOTAL_DATA_UPDATE)

        let result: State.IWatchState = {
            ...state,
            watchTotalData: updateWatchTotalData(state, action.payload.newWatchTotalDataUpdate),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_WATCH_TOTAL_DATA_UPDATE, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_WATCH_TOTAL_DATA_DELETE]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_WATCH_TOTAL_DATA_DELETE_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_WATCH_TOTAL_DATA_DELETE)

        let result: State.IWatchState = {
            ...state,
            watchTotalData: deleteWatchTotalData(state, action.payload.newWatchTotalDataDelete),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_WATCH_TOTAL_DATA_DELETE, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_GET_WATCH_LIST]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_GET_WATCH_LIST_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_WATCH_LIST)

        let result: State.IWatchState = {
            ...state,
            watchList: {
                ...state.watchList,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_WATCH_LIST, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_GET_WATCH_LIST_SUCCESS]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_GET_WATCH_LIST_SUCCESS_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_WATCH_LIST_SUCCESS)

        let result: State.IWatchState = {
            ...state,
            watchList: {
                ...state.watchList,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_WATCH_LIST_SUCCESS, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_GET_WATCH_LIST_FAILURE]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_GET_WATCH_LIST_FAILURE_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_WATCH_LIST_FAILURE)

        let result: State.IWatchState = {
            ...state,
            watchList: {
                ...state.watchList,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_WATCH_LIST_FAILURE, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_POST_WATCH_CREATE]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_POST_WATCH_CREATE_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_POST_WATCH_CREATE)

        let result: State.IWatchState = {
            ...state,
            watchCreate: {
                ...state.watchCreate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_POST_WATCH_CREATE, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_POST_WATCH_CREATE_SUCCESS]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_POST_WATCH_CREATE_SUCCESS_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_POST_WATCH_CREATE_SUCCESS)

        let result: State.IWatchState = {
            ...state,
            watchCreate: {
                ...state.watchCreate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_POST_WATCH_CREATE_SUCCESS, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_POST_WATCH_CREATE_FAILURE]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_POST_WATCH_CREATE_FAILURE_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_POST_WATCH_CREATE_FAILURE)

        let result: State.IWatchState = {
            ...state,
            watchCreate: {
                ...state.watchCreate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_POST_WATCH_CREATE_FAILURE, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_GET_WATCH_ITEM]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_GET_WATCH_ITEM_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_WATCH_ITEM)

        let result: State.IWatchState = {
            ...state,
            watchItem: {
                ...state.watchItem,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_WATCH_ITEM, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_GET_WATCH_ITEM_SUCCESS]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_GET_WATCH_ITEM_SUCCESS_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_WATCH_ITEM_SUCCESS)

        let result: State.IWatchState = {
            ...state,
            watchItem: {
                ...state.watchItem,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_WATCH_ITEM_SUCCESS, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_GET_WATCH_ITEM_FAILURE]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_GET_WATCH_LIST_FAILURE_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_WATCH_ITEM_FAILURE)

        let result: State.IWatchState = {
            ...state,
            watchItem: {
                ...state.watchItem,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_WATCH_ITEM_FAILURE, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_PUT_WATCH_UPDATE]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_PUT_WATCH_UPDATE_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_PUT_WATCH_UPDATE)

        let result: State.IWatchState = {
            ...state,
            watchUpdate: {
                ...state.watchUpdate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_PUT_WATCH_UPDATE, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_PUT_WATCH_UPDATE_SUCCESS]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_PUT_WATCH_UPDATE_SUCCESS_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_PUT_WATCH_UPDATE_SUCCESS)

        let result: State.IWatchState = {
            ...state,
            watchUpdate: {
                ...state.watchUpdate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_PUT_WATCH_UPDATE_SUCCESS, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_PUT_WATCH_UPDATE_FAILURE]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_PUT_WATCH_UPDATE_FAILURE_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_PUT_WATCH_UPDATE_FAILURE)

        let result: State.IWatchState = {
            ...state,
            watchUpdate: {
                ...state.watchUpdate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_PUT_WATCH_UPDATE_FAILURE, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_DELETE_WATCH_DELETE]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_DELETE_WATCH_DELETE_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_DELETE_WATCH_DELETE)

        let result: State.IWatchState = {
            ...state,
            watchDelete: {
                ...state.watchDelete,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_DELETE_WATCH_DELETE, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_DELETE_WATCH_DELETE_SUCCESS]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_DELETE_WATCH_DELETE_SUCCESS_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_DELETE_WATCH_DELETE_SUCCESS)

        let result: State.IWatchState = {
            ...state,
            watchDelete: {
                ...state.watchDelete,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_DELETE_WATCH_DELETE_SUCCESS, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_DELETE_WATCH_DELETE_FAILURE]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_DELETE_WATCH_DELETE_FAILURE_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_DELETE_WATCH_DELETE_FAILURE)

        let result: State.IWatchState = {
            ...state,
            watchDelete: {
                ...state.watchDelete,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_DELETE_WATCH_DELETE_FAILURE, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_GET_FILE]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_GET_FILE_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_FILE)

        let result: State.IWatchState = {
            ...state,
            file: {
                ...state.file,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_FILE, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_GET_FILE_SUCCESS]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_GET_FILE_SUCCESS_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_FILE_SUCCESS)

        let result: State.IWatchState = {
            ...state,
            file: {
                ...state.file,
                phase: 'Success',
                date: new Date(),
                data: action.payload.file,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_FILE_SUCCESS, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_GET_FILE_FAILURE]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_GET_FILE_FAILURE_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_FILE_FAILURE)

        let result: State.IWatchState = {
            ...state,
            file: {
                ...state.file,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_FILE_FAILURE, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_POST_FILE_UPLOAD]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_POST_FILE_UPLOAD_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_POST_FILE_UPLOAD)

        let result: State.IWatchState = {
            ...state,
            fileCreate: {
                ...state.fileCreate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_POST_FILE_UPLOAD, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS)

        let result: State.IWatchState = {
            ...state,
            fileCreate: {
                ...state.fileCreate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileItem,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_POST_FILE_UPLOAD_FAILURE]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_POST_FILE_UPLOAD_FAILURE_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_POST_FILE_UPLOAD_FAILURE)

        let result: State.IWatchState = {
            ...state,
            fileCreate: {
                ...state.fileCreate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_POST_FILE_UPLOAD_FAILURE, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_POST_FILE_LIST_UPLOAD]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_POST_FILE_LIST_UPLOAD_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_POST_FILE_LIST_UPLOAD)

        let result: State.IWatchState = {
            ...state,
            fileListCreate: {
                ...state.fileListCreate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_POST_FILE_LIST_UPLOAD, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS)

        let result: State.IWatchState = {
            ...state,
            fileListCreate: {
                ...state.fileListCreate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileListUploaded,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE)

        let result: State.IWatchState = {
            ...state,
            fileListCreate: {
                ...state.fileListCreate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_GET_FILE_INFO]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_GET_FILE_INFO_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_FILE_INFO)

        let result: State.IWatchState = {
            ...state,
            fileInfo: {
                ...state.fileInfo,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_FILE_INFO, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_GET_FILE_INFO_SUCCESS]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_GET_FILE_INFO_SUCCESS_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_FILE_INFO_SUCCESS)

        let result: State.IWatchState = {
            ...state,
            fileInfo: {
                ...state.fileInfo,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileItem,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_FILE_INFO_SUCCESS, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_GET_FILE_INFO_FAILURE]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_GET_FILE_INFO_FAILURE_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_FILE_INFO_FAILURE)

        let result: State.IWatchState = {
            ...state,
            fileInfo: {
                ...state.fileInfo,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_GET_FILE_INFO_FAILURE, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_PUT_FILE_UPDATE]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_PUT_FILE_UPDATE_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_PUT_FILE_UPDATE)

        let result: State.IWatchState = {
            ...state,
            fileUpdate: {
                ...state.fileUpdate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_PUT_FILE_UPDATE, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS)

        let result: State.IWatchState = {
            ...state,
            fileUpdate: {
                ...state.fileUpdate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileItem,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_PUT_FILE_UPDATE_FAILURE]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_PUT_FILE_UPDATE_FAILURE_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_PUT_FILE_UPDATE_FAILURE)

        let result: State.IWatchState = {
            ...state,
            fileUpdate: {
                ...state.fileUpdate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_PUT_FILE_UPDATE_FAILURE, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_DELETE_FILE_DELETE]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_DELETE_FILE_DELETE_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_DELETE_FILE_DELETE)

        let result: State.IWatchState = {
            ...state,
            fileDelete: {
                ...state.fileDelete,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_DELETE_FILE_DELETE, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS)

        let result: State.IWatchState = {
            ...state,
            fileDelete: {
                ...state.fileDelete,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileItem,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CALL_DELETE_FILE_DELETE_FAILURE]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CALL_DELETE_FILE_DELETE_FAILURE_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CALL_DELETE_FILE_DELETE_FAILURE)

        let result: State.IWatchState = {
            ...state,
            fileDelete: {
                ...state.fileDelete,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CALL_DELETE_FILE_DELETE_FAILURE, 100, isDev)

        return result
    },

    [actionsWatch.PERFORM_CONTAINER_INIT]: (state: State.IWatchState, action: Models.IAction<actionsWatch.PERFORM_CONTAINER_INIT_PAYLOAD>): State.IWatchState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsWatch.PERFORM_CONTAINER_INIT)

        let result: State.IWatchState = {
            ...ModelsWatch.initialState.state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsWatch.PERFORM_CONTAINER_INIT, 100, isDev)

        return result
    },

}, ModelsWatch.initialState.state)

export default reducerAuthorized
