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

    [actionsBillArchive.PERFORM_CALL_GET_BILL_ARCHIVE]: (state: State.IBillArchiveState, action: Models.IAction<actionsBillArchive.PERFORM_CALL_GET_BILL_PAYLOAD>): State.IBillArchiveState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBillArchive.PERFORM_CALL_GET_BILL_ARCHIVE)

        let result: State.IBillArchiveState = {
            ...state,
            bill: {
                ...state.bill,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBillArchive.PERFORM_CALL_GET_BILL_ARCHIVE, 100, isDev)

        return result
    },

    [actionsBillArchive.PERFORM_CALL_GET_BILL_ARCHIVE_SUCCESS]: (state: State.IBillArchiveState, action: Models.IAction<actionsBillArchive.PERFORM_CALL_GET_BILL_SUCCESS_PAYLOAD>): State.IBillArchiveState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBillArchive.PERFORM_CALL_GET_BILL_ARCHIVE_SUCCESS)

        let result: State.IBillArchiveState = {
            ...state,
            bill: {
                ...state.bill,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBillArchive.PERFORM_CALL_GET_BILL_ARCHIVE_SUCCESS, 100, isDev)

        return result
    },

    [actionsBillArchive.PERFORM_CALL_GET_BILL_ARCHIVE_FAILURE]: (state: State.IBillArchiveState, action: Models.IAction<actionsBillArchive.PERFORM_CALL_GET_BILL_FAILURE_PAYLOAD>): State.IBillArchiveState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBillArchive.PERFORM_CALL_GET_BILL_ARCHIVE_FAILURE)

        let result: State.IBillArchiveState = {
            ...state,
            bill: {
                ...state.bill,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBillArchive.PERFORM_CALL_GET_BILL_ARCHIVE_FAILURE, 100, isDev)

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
