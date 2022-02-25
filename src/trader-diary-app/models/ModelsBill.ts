/**
 * Models for Bill container.
 *
 * @author Makhonin I.V.
 */

import {defaultValues} from '../common/DefaultValues'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

export const initialState = {
    get state(): State.IBillState {
        return {
            /* START - Reducer Bill default state values for additional fields. */
            bill: defaultValues.ServiceStatus,
            /* END - Reducer Bill default state values for additional fields. */
        }
    }
}

export type ICallGetBill = () => void
export type IPerformContainerInit = () => void
