/**
 * Actions of Authorization container.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

export const PERFORM_INPUT_LOGIN: string = 'CONTAINER_AUTHORIZATION_PERFORM_INPUT_LOGIN'
export const PERFORM_INPUT_PASSWORD: string = 'CONTAINER_AUTHORIZATION_PERFORM_INPUT_PASSWORD'
export const PERFORM_SIGN_IN: string = 'CONTAINER_AUTHORIZATION_PERFORM_SIGN_IN'
export const PERFORM_SIGN_OUT: string = 'CONTAINER_AUTHORIZATION_PERFORM_SIGN_OUT'
export const PERFORM_INPUT_AUTHORIZATION: string = 'CONTAINER_AUTHORIZATION_PERFORM_INPUT_AUTHORIZATION'
export const PERFORM_CHECK_USER_AUTHORIZATION: string = 'CONTAINER_AUTHORIZATION_PERFORM_CHECK_USER_AUTHORIZATION'
export const PERFORM_CONTAINER_INIT: string = 'CONTAINER_AUTHORIZATION_PERFORM_CONTAINER_INIT'

export type PERFORM_INPUT_LOGIN_PAYLOAD = { login: string }
export const performInputLogin = (login: string): Models.IAction<PERFORM_INPUT_LOGIN_PAYLOAD> => ({
    type: PERFORM_INPUT_LOGIN,
    payload: {
        login: login,
    },
})

export type PERFORM_INPUT_PASSWORD_PAYLOAD = { password: string }
export const performInputPassword = (password: string): Models.IAction<PERFORM_INPUT_PASSWORD_PAYLOAD> => ({
    type: PERFORM_INPUT_PASSWORD,
    payload: {
        password: password,
    },
})

export type PERFORM_SIGN_IN_PAYLOAD = {}
export const performSignIn = (): Models.IAction<PERFORM_SIGN_IN_PAYLOAD> => ({
    type: PERFORM_SIGN_IN,
    payload: {},
})

export type PERFORM_SIGN_OUT_PAYLOAD = {}
export const performSignOut = (): Models.IAction<PERFORM_SIGN_OUT_PAYLOAD> => ({
    type: PERFORM_SIGN_OUT,
    payload: {},
})

export type PERFORM_INPUT_AUTHORIZATION_PAYLOAD = { isAuthorization: boolean }
export const performInputAuthorization = (isAuthorization: boolean): Models.IAction<PERFORM_INPUT_AUTHORIZATION_PAYLOAD> => ({
    type: PERFORM_INPUT_AUTHORIZATION,
    payload: {
        isAuthorization: isAuthorization,
    },
})

export type PERFORM_CHECK_USER_AUTHORIZATION_PAYLOAD = {}
export const performCheckUserAuthorization = (): Models.IAction<PERFORM_CHECK_USER_AUTHORIZATION_PAYLOAD> => ({
    type: PERFORM_CHECK_USER_AUTHORIZATION,
    payload: {},
})

export type PERFORM_CONTAINER_INIT_PAYLOAD = { /** TYPING */ }
export const performContainerInit = (): Models.IAction<PERFORM_CONTAINER_INIT_PAYLOAD> => ({
    type: PERFORM_CONTAINER_INIT,
    payload: { /** DATA WHILE INITIAL */ },
})
