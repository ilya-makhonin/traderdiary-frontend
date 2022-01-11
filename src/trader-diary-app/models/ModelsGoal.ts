/**
 * Models for Goal container.
 *
 * @author Makhonin I.V.
 */

import {defaultValues} from '../common/DefaultValues'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

export const initialState = {
    get state(): State.IGoalState {
        return {
            /* START - Reducer Goal default state values for additional fields. */
            goal: defaultValues.ServiceStatus,
            /* END - Reducer Goal default state values for additional fields. */
        }
    }
}

export type ICallGetGoal = () => void
export type IPerformContainerInit = () => void
