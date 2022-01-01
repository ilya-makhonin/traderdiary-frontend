/**
 * Reducer of Authorization container.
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

import * as actionsAuthorization from '../action/ActionAuthorization'
import * as ModelsAuthorization from '../../models/ModelsAuthorization'

const isDev: boolean = Config.getIsDevelopmentMode()

const handleActionsCustom = handleActions as any

const reducerAuthorized = handleActionsCustom({

    [actionsAuthorization.PERFORM_INPUT_LOGIN]: (state: State.IAuthorizationState, action: Models.IAction<actionsAuthorization.PERFORM_INPUT_LOGIN_PAYLOAD>): State.IAuthorizationState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsAuthorization.PERFORM_INPUT_LOGIN)

        let result: State.IAuthorizationState = {
            ...state,
            inputLogin: action.payload.login,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsAuthorization.PERFORM_INPUT_LOGIN, 100, isDev)

        return result
    },

    [actionsAuthorization.PERFORM_INPUT_PASSWORD]: (state: State.IAuthorizationState, action: Models.IAction<actionsAuthorization.PERFORM_INPUT_PASSWORD_PAYLOAD>): State.IAuthorizationState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsAuthorization.PERFORM_INPUT_PASSWORD)

        let result: State.IAuthorizationState = {
            ...state,
            inputPassword: action.payload.password,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsAuthorization.PERFORM_INPUT_PASSWORD, 100, isDev)

        return result
    },

    [actionsAuthorization.PERFORM_SIGN_IN]: (state: State.IAuthorizationState, action: Models.IAction<actionsAuthorization.PERFORM_SIGN_IN_PAYLOAD>): State.IAuthorizationState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsAuthorization.PERFORM_SIGN_IN)

        let result: State.IAuthorizationState = {
            ...state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsAuthorization.PERFORM_SIGN_IN, 100, isDev)

        return result
    },

    [actionsAuthorization.PERFORM_SIGN_OUT]: (state: State.IAuthorizationState, action: Models.IAction<actionsAuthorization.PERFORM_SIGN_OUT_PAYLOAD>): State.IAuthorizationState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsAuthorization.PERFORM_SIGN_OUT)

        let result: State.IAuthorizationState = {
            ...state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsAuthorization.PERFORM_SIGN_OUT, 100, isDev)

        return result
    },

    [actionsAuthorization.PERFORM_INPUT_AUTHORIZATION]: (state: State.IAuthorizationState, action: Models.IAction<actionsAuthorization.PERFORM_INPUT_AUTHORIZATION_PAYLOAD>): State.IAuthorizationState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsAuthorization.PERFORM_INPUT_AUTHORIZATION)

        let result: State.IAuthorizationState = {
            ...state,
            inputAuthorization: action.payload.isAuthorization,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsAuthorization.PERFORM_INPUT_AUTHORIZATION, 100, isDev)

        return result
    },

    [actionsAuthorization.PERFORM_CHECK_USER_AUTHORIZATION]: (state: State.IAuthorizationState, action: Models.IAction<actionsAuthorization.PERFORM_CHECK_USER_AUTHORIZATION_PAYLOAD>): State.IAuthorizationState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsAuthorization.PERFORM_CHECK_USER_AUTHORIZATION)

        let result: State.IAuthorizationState = {
            ...state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsAuthorization.PERFORM_CHECK_USER_AUTHORIZATION, 100, isDev)

        return result
    },

    [actionsAuthorization.PERFORM_CONTAINER_INIT]: (state: State.IAuthorizationState, action: Models.IAction<actionsAuthorization.PERFORM_CONTAINER_INIT_PAYLOAD>): State.IAuthorizationState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsAuthorization.PERFORM_CONTAINER_INIT)

        let result: State.IAuthorizationState = {
            ...ModelsAuthorization.initialState.state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsAuthorization.PERFORM_CONTAINER_INIT, 100, isDev)

        return result
    },

}, ModelsAuthorization.initialState.state)

export default reducerAuthorized
