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

import { defaultValues } from '../../common/DefaultValues'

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

    /* START - Container Authorization thunk performInputLogin before execute code. */
    /* END - Container Authorization thunk performInputLogin before execute code. */

    dispatch(actionAuthorization.performInputLogin(login))

    /* START - Container Authorization thunk performInputLogin after execute code. */
    /* END - Container Authorization thunk performInputLogin after execute code. */

}

export const performInputPassword = (password: string) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Authorization thunk performInputPassword before execute code. */
    /* END - Container Authorization thunk performInputPassword before execute code. */

    dispatch(actionAuthorization.performInputPassword(password))

    /* START - Container Authorization thunk performInputPassword after execute code. */
    /* END - Container Authorization thunk performInputPassword after execute code. */

}

export const performSignIn = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Authorization thunk performSignIn before execute code. */
    /* END - Container Authorization thunk performSignIn before execute code. */

    dispatch(actionAuthorization.performSignIn())

    /* START - Container Authorization thunk performSignIn after execute code. */
    // TODO - Authorization
    // {
    //     GlobalUtil.cookie.setCookie('isUserAuthorization', true)
    //     dispatch(performInputAuthorization(true))
    // }
    /* END - Container Authorization thunk performSignIn after execute code. */

}

export const performSignOut = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Authorization thunk performSignOut before execute code. */
    /* END - Container Authorization thunk performSignOut before execute code. */

    dispatch(actionAuthorization.performSignOut())

    /* START - Container Authorization thunk performSignOut after execute code. */
    // TODO - Authorization
    // {
    //     GlobalUtil.cookie.deleteCookie('isUserAuthorization')
    //     dispatch(performInputAuthorization(false))
    // }
    /* END - Container Authorization thunk performSignOut after execute code. */

}

export const performInputAuthorization = (isAuthorization: boolean) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Authorization thunk performInputAuthorization before execute code. */
    /* END - Container Authorization thunk performInputAuthorization before execute code. */

    dispatch(actionAuthorization.performInputAuthorization(isAuthorization))

    /* START - Container Authorization thunk performInputAuthorization after execute code. */
    /* END - Container Authorization thunk performInputAuthorization after execute code. */

}

export const performCheckUserAuthorization = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Authorization thunk performCheckUserAuthorization before execute code. */
    /* END - Container Authorization thunk performCheckUserAuthorization before execute code. */

    dispatch(actionAuthorization.performCheckUserAuthorization())

    /* START - Container Authorization thunk performCheckUserAuthorization after execute code. */
    const isUserAuthorization: boolean | null = GlobalUtil.cookie.getCookie<boolean>('isUserAuthorization')

    if (isUserAuthorization) {
        dispatch(performInputAuthorization(true))
    }
    /* END - Container Authorization thunk performCheckUserAuthorization after execute code. */

}

export const performContainerInit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Authorization thunk performContainerInit before execute code. */
    /* END - Container Authorization thunk performContainerInit before execute code. */

    dispatch(actionAuthorization.performContainerInit())

    /* START - Container Authorization thunk performContainerInit after execute code. */
    {
        dispatch(performCheckUserAuthorization())
    }
    /* END - Container Authorization thunk performContainerInit after execute code. */

}
