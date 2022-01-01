/**
 * Thunk of Authorization container.
 *
 * @author Makhonin I.V.
 */

import {
    Config,
    GlobalUtil,
} from 'trader-diary-app'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { State } from 'trader-diary-app'

import { defaultValues } from '../../models/Models'

import * as Converters from '../../modules/Converters'

import * as actionAuthorization from '../action/ActionAuthorization'

import * as util from '../../common/Util'

// import * as AuthorizationMock from '../../mock/MockAuthorization'

const isMockEnabled: boolean = Config.getIsMockEnabled().isEnabledAuthorizationMock

export const getInstanceReducerState = (state: State.IRootState): State.IAuthorizationState => {
    return state.reducerAuthorization
}

export const performInputLogin = (login: string) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container All Mashines thunk performInputLogin before execute code. */
    /* END - Container All Mashines thunk performInputLogin before execute code. */

    dispatch(actionAuthorization.performInputLogin(login))

    /* START - Container All Mashines thunk performInputLogin after execute code. */
    /* END - Container All Mashines thunk performInputLogin after execute code. */

}

export const performInputPassword = (password: string) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container All Mashines thunk performInputPassword before execute code. */
    /* END - Container All Mashines thunk performInputPassword before execute code. */

    dispatch(actionAuthorization.performInputPassword(password))

    /* START - Container All Mashines thunk performInputPassword after execute code. */
    /* END - Container All Mashines thunk performInputPassword after execute code. */

}

export const performSignIn = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container All Mashines thunk performSignIn before execute code. */
    /* END - Container All Mashines thunk performSignIn before execute code. */

    dispatch(actionAuthorization.performSignIn())

    /* START - Container All Mashines thunk performSignIn after execute code. */
    {
        GlobalUtil.cookie.setCookie('isUserAuthorization', true)
        dispatch(performInputAuthorization(true))
    }
    /* END - Container All Mashines thunk performSignIn after execute code. */

}

export const performSignOut = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container All Mashines thunk performSignOut before execute code. */
    /* END - Container All Mashines thunk performSignOut before execute code. */

    dispatch(actionAuthorization.performSignOut())

    /* START - Container All Mashines thunk performSignOut after execute code. */
    {
        GlobalUtil.cookie.deleteCookie('isUserAuthorization')
        dispatch(performInputAuthorization(false))
    }
    /* END - Container All Mashines thunk performSignOut after execute code. */

}

export const performInputAuthorization = (isAuthorization: boolean) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container All Mashines thunk performInputAuthorization before execute code. */
    /* END - Container All Mashines thunk performInputAuthorization before execute code. */

    dispatch(actionAuthorization.performInputAuthorization(isAuthorization))

    /* START - Container All Mashines thunk performInputAuthorization after execute code. */
    /* END - Container All Mashines thunk performInputAuthorization after execute code. */

}

export const performCheckUserAuthorization = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container All Mashines thunk performCheckUserAuthorization before execute code. */
    /* END - Container All Mashines thunk performCheckUserAuthorization before execute code. */

    dispatch(actionAuthorization.performCheckUserAuthorization())

    /* START - Container All Mashines thunk performCheckUserAuthorization after execute code. */
    const isUserAuthorization: boolean | null = GlobalUtil.cookie.getCookie<boolean>('isUserAuthorization')

    if (isUserAuthorization) {
        dispatch(performInputAuthorization(true))
    }
    /* END - Container All Mashines thunk performCheckUserAuthorization after execute code. */

}

export const performContainerInit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container All Mashines thunk performContainerInit before execute code. */
    /* END - Container All Mashines thunk performContainerInit before execute code. */

    dispatch(actionAuthorization.performContainerInit())

    /* START - Container All Mashines thunk performContainerInit after execute code. */
    {
        dispatch(performCheckUserAuthorization())
    }
    /* END - Container All Mashines thunk performContainerInit after execute code. */

}
