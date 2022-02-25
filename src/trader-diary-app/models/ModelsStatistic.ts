/**
 * Models for Statistic container.
 *
 * @author Makhonin I.V.
 */

import {defaultValues} from '../common/DefaultValues'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

export const initialState = {
    get state(): State.IStatisticState {
        return {
            /* START - Reducer Statistic default state values for additional fields. */
            test: defaultValues.string,
            /* END - Reducer Statistic default state values for additional fields. */
        }
    }
}

export type IPerformContainerInit = () => void
