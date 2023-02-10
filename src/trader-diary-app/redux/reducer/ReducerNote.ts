/**
 * Reducer of Note container.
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

import * as actionsNote from '../action/ActionNote'
import * as ModelsNote from '../../models/ModelsNote'

import {
    concateNoteTotalData,
    createNoteTotalData,
    updateNoteTotalData,
    deleteNoteTotalData,
} from '../../common/Util'

const isDev: boolean = Config.getIsDevelopmentMode()

const handleActionsCustom = handleActions as any

const reducerNote = handleActionsCustom({

    [actionsNote.PERFORM_INPUT_NEW_NOTE_ROW]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_INPUT_NEW_NOTE_ROW_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_INPUT_NEW_NOTE_ROW)

        let result: State.INoteState = {
            ...state,
            inputNewNoteRow: action.payload.inputNewNoteRow,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_INPUT_NEW_NOTE_ROW, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_INPUT_FILE_LIST_FOR_UPLOAD]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_INPUT_FILE_LIST_FOR_UPLOAD_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_INPUT_FILE_LIST_FOR_UPLOAD)

        let result: State.INoteState = {
            ...state,
            inputFileListForUpload: action.payload.inputFileListForUpload,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_INPUT_FILE_LIST_FOR_UPLOAD, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_INPUT_UPLOADED_FILE_LIST]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_INPUT_UPLOADED_FILE_LIST_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_INPUT_UPLOADED_FILE_LIST)

        let result: State.INoteState = {
            ...state,
            inputUploadedFileList: action.payload.inputUploadedFileList,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_INPUT_UPLOADED_FILE_LIST, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_INPUT_NOTE_ROW]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_INPUT_NOTE_ROW_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_INPUT_NOTE_ROW)

        let result: State.INoteState = {
            ...state,
            inputNoteRow: action.payload.data,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_INPUT_NOTE_ROW, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_NOTE_TOTAL_DATA]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_NOTE_TOTAL_DATA_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_NOTE_TOTAL_DATA)

        let result: State.INoteState = {
            ...state,
            noteTotalData: concateNoteTotalData(state, action.payload.newNoteTotalData),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_NOTE_TOTAL_DATA, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_NOTE_TOTAL_DATA_CREATE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_NOTE_TOTAL_DATA_CREATE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_NOTE_TOTAL_DATA_CREATE)

        let result: State.INoteState = {
            ...state,
            noteTotalData: createNoteTotalData(state, action.payload.newNoteTotalDataCreate),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_NOTE_TOTAL_DATA_CREATE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_NOTE_TOTAL_DATA_UPDATE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_NOTE_TOTAL_DATA_UPDATE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_NOTE_TOTAL_DATA_UPDATE)

        let result: State.INoteState = {
            ...state,
            noteTotalData: updateNoteTotalData(state, action.payload.newNoteTotalDataUpdate),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_NOTE_TOTAL_DATA_UPDATE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_NOTE_TOTAL_DATA_DELETE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_NOTE_TOTAL_DATA_DELETE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_NOTE_TOTAL_DATA_DELETE)

        let result: State.INoteState = {
            ...state,
            noteTotalData: deleteNoteTotalData(state, action.payload.newNoteTotalDataDelete),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_NOTE_TOTAL_DATA_DELETE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_GET_NOTE_LIST]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_GET_NOTE_LIST_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_GET_NOTE_LIST)

        let result: State.INoteState = {
            ...state,
            noteList: {
                ...state.noteList,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_GET_NOTE_LIST, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_GET_NOTE_LIST_SUCCESS]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_GET_NOTE_LIST_SUCCESS_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_GET_NOTE_LIST_SUCCESS)

        let result: State.INoteState = {
            ...state,
            noteList: {
                ...state.noteList,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_GET_NOTE_LIST_SUCCESS, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_GET_NOTE_LIST_FAILURE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_GET_NOTE_LIST_FAILURE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_GET_NOTE_LIST_FAILURE)

        let result: State.INoteState = {
            ...state,
            noteList: {
                ...state.noteList,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_GET_NOTE_LIST_FAILURE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_POST_NOTE_CREATE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_POST_NOTE_CREATE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_POST_NOTE_CREATE)

        let result: State.INoteState = {
            ...state,
            noteCreate: {
                ...state.noteCreate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_POST_NOTE_CREATE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_POST_NOTE_CREATE_SUCCESS]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_POST_NOTE_CREATE_SUCCESS_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_POST_NOTE_CREATE_SUCCESS)

        let result: State.INoteState = {
            ...state,
            noteCreate: {
                ...state.noteCreate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_POST_NOTE_CREATE_SUCCESS, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_POST_NOTE_CREATE_FAILURE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_POST_NOTE_CREATE_FAILURE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_POST_NOTE_CREATE_FAILURE)

        let result: State.INoteState = {
            ...state,
            noteCreate: {
                ...state.noteCreate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_POST_NOTE_CREATE_FAILURE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_GET_NOTE_ITEM]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_GET_NOTE_ITEM_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_GET_NOTE_ITEM)

        let result: State.INoteState = {
            ...state,
            noteItem: {
                ...state.noteItem,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_GET_NOTE_ITEM, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_GET_NOTE_ITEM_SUCCESS]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_GET_NOTE_ITEM_SUCCESS_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_GET_NOTE_ITEM_SUCCESS)

        let result: State.INoteState = {
            ...state,
            noteItem: {
                ...state.noteItem,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_GET_NOTE_ITEM_SUCCESS, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_GET_NOTE_ITEM_FAILURE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_GET_NOTE_LIST_FAILURE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_GET_NOTE_ITEM_FAILURE)

        let result: State.INoteState = {
            ...state,
            noteItem: {
                ...state.noteItem,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_GET_NOTE_ITEM_FAILURE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_PUT_NOTE_UPDATE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_PUT_NOTE_UPDATE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_PUT_NOTE_UPDATE)

        let result: State.INoteState = {
            ...state,
            noteUpdate: {
                ...state.noteUpdate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_PUT_NOTE_UPDATE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_PUT_NOTE_UPDATE_SUCCESS]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_PUT_NOTE_UPDATE_SUCCESS_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_PUT_NOTE_UPDATE_SUCCESS)

        let result: State.INoteState = {
            ...state,
            noteUpdate: {
                ...state.noteUpdate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_PUT_NOTE_UPDATE_SUCCESS, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_PUT_NOTE_UPDATE_FAILURE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_PUT_NOTE_UPDATE_FAILURE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_PUT_NOTE_UPDATE_FAILURE)

        let result: State.INoteState = {
            ...state,
            noteUpdate: {
                ...state.noteUpdate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_PUT_NOTE_UPDATE_FAILURE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_DELETE_NOTE_DELETE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_DELETE_NOTE_DELETE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_DELETE_NOTE_DELETE)

        let result: State.INoteState = {
            ...state,
            noteDelete: {
                ...state.noteDelete,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_DELETE_NOTE_DELETE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_DELETE_NOTE_DELETE_SUCCESS]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_DELETE_NOTE_DELETE_SUCCESS_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_DELETE_NOTE_DELETE_SUCCESS)

        let result: State.INoteState = {
            ...state,
            noteDelete: {
                ...state.noteDelete,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_DELETE_NOTE_DELETE_SUCCESS, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_DELETE_NOTE_DELETE_FAILURE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_DELETE_NOTE_DELETE_FAILURE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_DELETE_NOTE_DELETE_FAILURE)

        let result: State.INoteState = {
            ...state,
            noteDelete: {
                ...state.noteDelete,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_DELETE_NOTE_DELETE_FAILURE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_GET_FILE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_GET_FILE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_GET_FILE)

        let result: State.INoteState = {
            ...state,
            file: {
                ...state.file,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_GET_FILE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_GET_FILE_SUCCESS]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_GET_FILE_SUCCESS_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_GET_FILE_SUCCESS)

        let result: State.INoteState = {
            ...state,
            file: {
                ...state.file,
                phase: 'Success',
                date: new Date(),
                data: action.payload.file,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_GET_FILE_SUCCESS, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_GET_FILE_FAILURE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_GET_FILE_FAILURE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_GET_FILE_FAILURE)

        let result: State.INoteState = {
            ...state,
            file: {
                ...state.file,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_GET_FILE_FAILURE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_POST_FILE_UPLOAD]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_POST_FILE_UPLOAD_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_POST_FILE_UPLOAD)

        let result: State.INoteState = {
            ...state,
            fileCreate: {
                ...state.fileCreate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_POST_FILE_UPLOAD, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS)

        let result: State.INoteState = {
            ...state,
            fileCreate: {
                ...state.fileCreate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileItem,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_POST_FILE_UPLOAD_SUCCESS, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_POST_FILE_UPLOAD_FAILURE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_POST_FILE_UPLOAD_FAILURE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_POST_FILE_UPLOAD_FAILURE)

        let result: State.INoteState = {
            ...state,
            fileCreate: {
                ...state.fileCreate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_POST_FILE_UPLOAD_FAILURE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_POST_FILE_LIST_UPLOAD]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_POST_FILE_LIST_UPLOAD_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_POST_FILE_LIST_UPLOAD)

        let result: State.INoteState = {
            ...state,
            fileListCreate: {
                ...state.fileListCreate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_POST_FILE_LIST_UPLOAD, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS)

        let result: State.INoteState = {
            ...state,
            fileListCreate: {
                ...state.fileListCreate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileListUploaded,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_POST_FILE_LIST_UPLOAD_SUCCESS, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE)

        let result: State.INoteState = {
            ...state,
            fileListCreate: {
                ...state.fileListCreate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_POST_FILE_LIST_UPLOAD_FAILURE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_GET_FILE_INFO]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_GET_FILE_INFO_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_GET_FILE_INFO)

        let result: State.INoteState = {
            ...state,
            fileInfo: {
                ...state.fileInfo,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_GET_FILE_INFO, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_GET_FILE_INFO_SUCCESS]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_GET_FILE_INFO_SUCCESS_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_GET_FILE_INFO_SUCCESS)

        let result: State.INoteState = {
            ...state,
            fileInfo: {
                ...state.fileInfo,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileItem,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_GET_FILE_INFO_SUCCESS, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_GET_FILE_INFO_FAILURE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_GET_FILE_INFO_FAILURE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_GET_FILE_INFO_FAILURE)

        let result: State.INoteState = {
            ...state,
            fileInfo: {
                ...state.fileInfo,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_GET_FILE_INFO_FAILURE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_PUT_FILE_UPDATE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_PUT_FILE_UPDATE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_PUT_FILE_UPDATE)

        let result: State.INoteState = {
            ...state,
            fileUpdate: {
                ...state.fileUpdate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_PUT_FILE_UPDATE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS)

        let result: State.INoteState = {
            ...state,
            fileUpdate: {
                ...state.fileUpdate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileItem,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_PUT_FILE_UPDATE_SUCCESS, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_PUT_FILE_UPDATE_FAILURE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_PUT_FILE_UPDATE_FAILURE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_PUT_FILE_UPDATE_FAILURE)

        let result: State.INoteState = {
            ...state,
            fileUpdate: {
                ...state.fileUpdate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_PUT_FILE_UPDATE_FAILURE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_DELETE_FILE_DELETE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_DELETE_FILE_DELETE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_DELETE_FILE_DELETE)

        let result: State.INoteState = {
            ...state,
            fileDelete: {
                ...state.fileDelete,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_DELETE_FILE_DELETE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS)

        let result: State.INoteState = {
            ...state,
            fileDelete: {
                ...state.fileDelete,
                phase: 'Success',
                date: new Date(),
                data: action.payload.fileItem,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_DELETE_FILE_DELETE_SUCCESS, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CALL_DELETE_FILE_DELETE_FAILURE]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CALL_DELETE_FILE_DELETE_FAILURE_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CALL_DELETE_FILE_DELETE_FAILURE)

        let result: State.INoteState = {
            ...state,
            fileDelete: {
                ...state.fileDelete,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CALL_DELETE_FILE_DELETE_FAILURE, 100, isDev)

        return result
    },

    [actionsNote.PERFORM_CONTAINER_INIT]: (state: State.INoteState, action: Models.IAction<actionsNote.PERFORM_CONTAINER_INIT_PAYLOAD>): State.INoteState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsNote.PERFORM_CONTAINER_INIT)

        let result: State.INoteState = {
            ...ModelsNote.initialState.state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsNote.PERFORM_CONTAINER_INIT, 100, isDev)

        return result
    },

}, ModelsNote.initialState.state)

export default reducerNote
