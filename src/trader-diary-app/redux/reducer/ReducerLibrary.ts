/**
 * Reducer of Library container.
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

import * as actionsLibrary from '../action/ActionLibrary'
import * as ModelsLibrary from '../../models/ModelsLibrary'
import { defaultValues } from '../../common/DefaultValues'

import {
    concateLibraryTotalData,
    createLibraryTotalData,
    updateLibraryTotalData,
    deleteLibraryTotalData,
} from '../../common/Util'

const isDev: boolean = Config.getIsDevelopmentMode()

const handleActionsCustom = handleActions as any

const reducerAuthorized = handleActionsCustom({

    [actionsLibrary.PERFORM_INPUT_LIBRARY_ROW]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_INPUT_LIBRARY_ROW_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_INPUT_LIBRARY_ROW)

        let result: State.ILibraryState = {
            ...state,
            inputLibraryRow: action.payload.inputLibraryRow,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_INPUT_LIBRARY_ROW, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_LIBRARY_TOTAL_DATA]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_LIBRARY_TOTAL_DATA_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_LIBRARY_TOTAL_DATA)

        let result: State.ILibraryState = {
            ...state,
            libraryTotalData: concateLibraryTotalData(state, action.payload.newLibraryTotalData),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_LIBRARY_TOTAL_DATA, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_LIBRARY_TOTAL_DATA_RESET]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_LIBRARY_TOTAL_DATA_RESET_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_LIBRARY_TOTAL_DATA_RESET)

        let result: State.ILibraryState = {
            ...state,
            libraryTotalData: null,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_LIBRARY_TOTAL_DATA_RESET, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_LIBRARY_TOTAL_DATA_CREATE]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_LIBRARY_TOTAL_DATA_CREATE_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_LIBRARY_TOTAL_DATA_CREATE)

        let result: State.ILibraryState = {
            ...state,
            libraryTotalData: createLibraryTotalData(state, action.payload.newLibraryTotalDataCreate),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_LIBRARY_TOTAL_DATA_CREATE, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_LIBRARY_TOTAL_DATA_UPDATE]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_LIBRARY_TOTAL_DATA_UPDATE_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_LIBRARY_TOTAL_DATA_UPDATE)

        let result: State.ILibraryState = {
            ...state,
            libraryTotalData: updateLibraryTotalData(state, action.payload.newLibraryTotalDataUpdate),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_LIBRARY_TOTAL_DATA_UPDATE, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_LIBRARY_TOTAL_DATA_DELETE]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_LIBRARY_TOTAL_DATA_DELETE_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_LIBRARY_TOTAL_DATA_DELETE)

        let result: State.ILibraryState = {
            ...state,
            libraryTotalData: deleteLibraryTotalData(state, action.payload.newLibraryTotalDataDelete),
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_LIBRARY_TOTAL_DATA_DELETE, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CALL_GET_LIBRARY_LIST]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CALL_GET_LIBRARY_LIST_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CALL_GET_LIBRARY_LIST)

        let result: State.ILibraryState = {
            ...state,
            libraryList: {
                ...state.libraryList,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CALL_GET_LIBRARY_LIST, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CALL_GET_LIBRARY_LIST_SUCCESS]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CALL_GET_LIBRARY_LIST_SUCCESS_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CALL_GET_LIBRARY_LIST_SUCCESS)

        let result: State.ILibraryState = {
            ...state,
            libraryList: {
                ...state.libraryList,
                phase: 'Success',
                date: new Date(),
                data: state.libraryList.data
                    ?  {
                        ...action.payload.data,
                        data: [
                            ...state.libraryList.data.data,
                            ...action.payload.data.data,
                        ],
                    }
                    : action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CALL_GET_LIBRARY_LIST_SUCCESS, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CALL_GET_LIBRARY_LIST_FAILURE]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CALL_GET_LIBRARY_LIST_FAILURE_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CALL_GET_LIBRARY_LIST_FAILURE)

        let result: State.ILibraryState = {
            ...state,
            libraryList: {
                ...state.libraryList,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CALL_GET_LIBRARY_LIST_FAILURE, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CALL_POST_BOOK_CREATE]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CALL_POST_BOOK_CREATE_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CALL_POST_BOOK_CREATE)

        let result: State.ILibraryState = {
            ...state,
            bookCreate: {
                ...state.bookCreate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CALL_POST_BOOK_CREATE, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CALL_POST_BOOK_CREATE_SUCCESS]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CALL_POST_BOOK_CREATE_SUCCESS_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CALL_POST_BOOK_CREATE_SUCCESS)

        let result: State.ILibraryState = {
            ...state,
            bookCreate: {
                ...state.bookCreate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            },
            libraryList: {
                ...state.libraryList,
                data: state.libraryList.data
                    ?  {
                        ...state.libraryList.data,
                        data: [
                            { ...action.payload.data },
                            ...state.libraryList.data.data,
                        ],
                    }
                    : {
                        ...defaultValues.LibraryResponse,
                        data: [{ ...action.payload.data }]
                    },
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CALL_POST_BOOK_CREATE_SUCCESS, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CALL_POST_BOOK_CREATE_FAILURE]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CALL_POST_BOOK_CREATE_FAILURE_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CALL_POST_BOOK_CREATE_FAILURE)

        let result: State.ILibraryState = {
            ...state,
            bookCreate: {
                ...state.bookCreate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CALL_POST_BOOK_CREATE_FAILURE, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CALL_GET_BOOK_ITEM]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CALL_GET_BOOK_ITEM_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CALL_GET_BOOK_ITEM)

        let result: State.ILibraryState = {
            ...state,
            bookItem: {
                ...state.bookItem,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CALL_GET_BOOK_ITEM, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CALL_GET_BOOK_ITEM_SUCCESS]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CALL_GET_BOOK_ITEM_SUCCESS_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CALL_GET_BOOK_ITEM_SUCCESS)

        let result: State.ILibraryState = {
            ...state,
            bookItem: {
                ...state.bookItem,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CALL_GET_BOOK_ITEM_SUCCESS, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CALL_GET_BOOK_ITEM_FAILURE]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CALL_GET_BOOK_ITEM_FAILURE_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CALL_GET_BOOK_ITEM_FAILURE)

        let result: State.ILibraryState = {
            ...state,
            bookItem: {
                ...state.bookItem,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CALL_GET_BOOK_ITEM_FAILURE, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CALL_PUT_BOOK_UPDATE]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CALL_PUT_BOOK_UPDATE_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CALL_PUT_BOOK_UPDATE)

        let result: State.ILibraryState = {
            ...state,
            bookUpdate: {
                ...state.bookUpdate,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CALL_PUT_BOOK_UPDATE, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CALL_PUT_BOOK_UPDATE_SUCCESS]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CALL_PUT_BOOK_UPDATE_SUCCESS_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CALL_PUT_BOOK_UPDATE_SUCCESS)

        let result: State.ILibraryState = {
            ...state,
            bookUpdate: {
                ...state.bookUpdate,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CALL_PUT_BOOK_UPDATE_SUCCESS, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CALL_PUT_BOOK_UPDATE_FAILURE]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CALL_PUT_BOOK_UPDATE_FAILURE_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CALL_PUT_BOOK_UPDATE_FAILURE)

        let result: State.ILibraryState = {
            ...state,
            bookUpdate: {
                ...state.bookUpdate,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CALL_PUT_BOOK_UPDATE_FAILURE, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CALL_DELETE_BOOK_DELETE]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CALL_DELETE_BOOK_DELETE_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CALL_DELETE_BOOK_DELETE)

        let result: State.ILibraryState = {
            ...state,
            bookDelete: {
                ...state.bookDelete,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CALL_DELETE_BOOK_DELETE, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CALL_DELETE_BOOK_DELETE_SUCCESS]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CALL_DELETE_BOOK_DELETE_SUCCESS_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CALL_DELETE_BOOK_DELETE_SUCCESS)

        let result: State.ILibraryState = {
            ...state,
            bookDelete: {
                ...state.bookDelete,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CALL_DELETE_BOOK_DELETE_SUCCESS, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CALL_DELETE_BOOK_DELETE_FAILURE]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CALL_DELETE_BOOK_DELETE_FAILURE_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CALL_DELETE_BOOK_DELETE_FAILURE)

        let result: State.ILibraryState = {
            ...state,
            bookDelete: {
                ...state.bookDelete,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CALL_DELETE_BOOK_DELETE_FAILURE, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CALL_GET_LIBRARY_LIST]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CALL_PUT_BOOK_MARK_READ_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CALL_PUT_BOOK_MARK_READ)

        let result: State.ILibraryState = {
            ...state,
            bookMarkRead: {
                ...state.bookMarkRead,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CALL_PUT_BOOK_MARK_READ, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CALL_PUT_BOOK_MARK_READ_SUCCESS]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CALL_PUT_BOOK_MARK_READ_SUCCESS_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CALL_PUT_BOOK_MARK_READ_SUCCESS)

        let result: State.ILibraryState = {
            ...state,
            bookMarkRead: {
                ...state.bookMarkRead,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CALL_PUT_BOOK_MARK_READ_SUCCESS, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CALL_PUT_BOOK_MARK_READ_FAILURE]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CALL_PUT_BOOK_MARK_READ_FAILURE_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CALL_PUT_BOOK_MARK_READ_FAILURE)

        let result: State.ILibraryState = {
            ...state,
            bookMarkRead: {
                ...state.bookMarkRead,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CALL_PUT_BOOK_MARK_READ_FAILURE, 100, isDev)

        return result
    },

    [actionsLibrary.PERFORM_CONTAINER_INIT]: (state: State.ILibraryState, action: Models.IAction<actionsLibrary.PERFORM_CONTAINER_INIT_PAYLOAD>): State.ILibraryState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsLibrary.PERFORM_CONTAINER_INIT)

        let result: State.ILibraryState = {
            ...ModelsLibrary.initialState.state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsLibrary.PERFORM_CONTAINER_INIT, 100, isDev)

        return result
    },

}, ModelsLibrary.initialState.state)

export default reducerAuthorized
