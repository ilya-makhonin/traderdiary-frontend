/**
 * Models for Main container.
 *
 * @author Makhonin I.V.
 */

import {defaultValues} from './Models'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

export const initialState = {
    get state(): State.IMainState {
        return {
            /* START - Reducer Main default state values for additional fields. */

            /* END - Reducer Main default state values for additional fields. */
        }
    }
}

export type IPerformContainerInit = () => void
