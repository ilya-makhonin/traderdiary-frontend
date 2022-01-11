/**
 * Models for Authorization container.
 *
 * @author Makhonin I.V.
 */

import {defaultValues} from '../common/DefaultValues'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

export const initialState = {
    get state(): State.IAuthorizationState {
        return {
            /* START - Reducer Authorization default state values for additional fields. */
            inputLogin: defaultValues.string,
            inputPassword: defaultValues.string,
            inputAuthorization: defaultValues.boolean,
            /* END - Reducer Authorization default state values for additional fields. */
        }
    }
}

export type PerformInputLogin = (login: string) => void
export type PerformInputPassword = (password: string) => void
export type PerformSignIn = () => void
export type PerformSignOut = () => void
export type PerformInputAuthorization = (isAuthorization: boolean) => void
export type PerformCheckUserAuthorization = () => void
export type IPerformContainerInit = () => void
