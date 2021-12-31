/**
 * Actions of Authorization container.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

export const PERFORM_INPUT_LOGIN: string = 'CONTAINER_AUTHORIZATION_PERFORM_INPUT_LOGIN'
export const PERFORM_INPUT_PASSWORD: string = 'CONTAINER_AUTHORIZATION_PERFORM_INPUT_PASSWORD'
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

export type PERFORM_CONTAINER_INIT_PAYLOAD = { /** TYPING */ }
export const performContainerInit = (): Models.IAction<PERFORM_CONTAINER_INIT_PAYLOAD> => ({
    type: PERFORM_CONTAINER_INIT,
    payload: { /** DATA WHILE INITIAL */ },
})
