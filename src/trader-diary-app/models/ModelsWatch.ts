/**
 * Models for Watch container.
 *
 * @author Makhonin I.V.
 */

import {defaultValues} from '../common/DefaultValues'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

export const initialState = {
    get state(): State.IWatchState {
        return {
            /* START - Reducer Watch default state values for additional fields. */
            watch: defaultValues.ServiceStatus,
            /* END - Reducer Watch default state values for additional fields. */
        }
    }
}

export type ICallGetWatch = () => void
export type IPerformContainerInit = () => void
