/**
 * Models for Library container.
 *
 * @author Makhonin I.V.
 */

import {defaultValues} from '../common/DefaultValues'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

export const initialState = {
    get state(): State.ILibraryState {
        return {
            /* START - Reducer Library default state values for additional fields. */
            library: defaultValues.ServiceStatus,
            /* END - Reducer Library default state values for additional fields. */
        }
    }
}

export type ICallGetLibrary = () => void
export type IPerformContainerInit = () => void
