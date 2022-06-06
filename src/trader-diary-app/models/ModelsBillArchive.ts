/**
 * Models for BillArchive container.
 *
 * @author Makhonin I.V.
 */

import {defaultValues} from '../common/DefaultValues'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

export const initialState = {
    get state(): State.IBillArchiveState {
        return {
            /* START - Reducer BillArchive default state values for additional fields. */
            inputArchiveBillId: defaultValues.string,
            inputModalDeleteBill: defaultValues.boolean,
            bill: defaultValues.ServiceStatus,
            /* END - Reducer BillArchive default state values for additional fields. */
        }
    }
}

export type ICallGetBillArchive = () => void
export type IPerformInputArchiveBillId = (billId: string) => void
export type IPerformInputModalDeleteBillOn = () => void
export type IPerformInputModalDeleteBillOff = () => void
export type IPerformContainerInit = () => void
