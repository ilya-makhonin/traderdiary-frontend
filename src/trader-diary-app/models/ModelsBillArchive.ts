/**
 * Models for BillArchive container.
 *
 * @author Makhonin I.V.
 */

import {defaultValues} from '../common/DefaultValues'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

import { State } from 'trader-diary-app'

export const initialState = {
    get state(): State.IBillArchiveState {
        return {
            /* START - Reducer BillArchive default state values for additional fields. */
            inputArchiveBillId: defaultValues.string,
            inputModalDeleteBill: defaultValues.boolean,

            inputModalExchange: null,
            inputArchiveBill: null,

            archiveList: defaultValues.ServiceStatus,
            archiveCreate: defaultValues.ServiceStatus,
            archiveItem: defaultValues.ServiceStatus,
            archiveDelete: defaultValues.ServiceStatus,
            /* END - Reducer BillArchive default state values for additional fields. */
        }
    }
}

export type IPerformInputArchiveBillId = (billId: string | null) => void

export type IPerformInputModalDeleteBillOn = () => void
export type IPerformInputModalDeleteBillOff = () => void

export type ICallGetArchiveList = () => void
export type ICallPostArchiveCreate = () => void
export type ICallGetArchiveItem = () => void
export type ICallDeleteArchiveDelete = () => void

export type IPerformInputModalExchange = (inputModalExchange: Service.IArchiveExchangeResponseItem[] | null) => void
export type IPerformInputArchiveBill = (inputArchiveBill: Models.IArchiveRequestData | null) => void

export type IPerformContainerInit = () => void
