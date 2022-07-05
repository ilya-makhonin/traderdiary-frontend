/**
 * Models for Note container.
 *
 * @author Makhonin I.V.
 */

import {defaultValues} from '../common/DefaultValues'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

export const initialState = {
    get state(): State.INoteState {
        return {
            /* START - Reducer Note default state values for additional fields. */
            inputNewRow: null,
            note: defaultValues.ServiceStatus,
            /* END - Reducer Note default state values for additional fields. */
        }
    }
}

export type ICallGetNote = () => void
export type IPerformInputNewRow = (newData: Models.IRowNoteData) => void
export type IPerformContainerInit = () => void
