/**
 * Models for All Mashines container.
 *
 * @author Makhonin I.V.
 */

import {defaultValues} from '../common/DefaultValues'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

export const initialState = {
    get state(): State.IAllMashinesState {
        return {
            /* START - Reducer Authorization default state values for additional fields. */
            test: '',
            /* END - Reducer Authorization default state values for additional fields. */
        }
    }
}

export type ICallGetSprinkler = () => void
export type IPerformContainerInit = () => void
