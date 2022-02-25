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

const isDev: boolean = Config.getIsDevelopmentMode()

const handleActionsCustom = handleActions as any

const reducerAuthorized = handleActionsCustom({

    [actionsBill.PERFORM_CALL_GET_BILL]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_GET_BILL_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_GET_BILL)

        let result: State.IBillState = {
            ...state,
            bill: {
                ...state.bill,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_GET_BILL, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_GET_BILL_SUCCESS]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_GET_BILL_SUCCESS_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_GET_BILL_SUCCESS)

        let result: State.IBillState = {
            ...state,
            bill: {
                ...state.bill,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_GET_BILL_SUCCESS, 100, isDev)

        return result
    },

    [actionsBill.PERFORM_CALL_GET_BILL_FAILURE]: (state: State.IBillState, action: Models.IAction<actionsBill.PERFORM_CALL_GET_BILL_FAILURE_PAYLOAD>): State.IBillState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsBill.PERFORM_CALL_GET_BILL_FAILURE)

        let result: State.IBillState = {
            ...state,
            bill: {
                ...state.bill,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsBill.PERFORM_CALL_GET_BILL_FAILURE, 100, isDev)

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
