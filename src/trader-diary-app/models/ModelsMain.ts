/**
 * Models for Main container.
 *
 * @author Makhonin I.V.
 */

import {defaultValues} from '../common/DefaultValues'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

export const initialState = {
    get state(): State.IMainState {
        return {
            /* START - Reducer Main default state values for additional fields. */
            inputMainGoal: defaultValues.string,
            inputNewBillName: defaultValues.string,
            inputMainImage: null,
            inputMainGoalEdit: defaultValues.boolean,
            inputNewBill: defaultValues.boolean,
            main: defaultValues.ServiceStatus,
            /* END - Reducer Main default state values for additional fields. */
        }
    }
}

export type IPerformInputMainGoal = (goal: string) => void
export type IPerformInputNewBillName = (billName: string) => void
export type IPerformInputMainImage = (image: File | string) => void
export type IPerformInputMainGoalEditOn = () => void
export type IPerformInputMainGoalEditOff = () => void
export type IPerformInputNewBillOn = () => void
export type IPerformInputNewBillOff = () => void
export type ICallGetMain = () => void
export type IPerformContainerInit = () => void
