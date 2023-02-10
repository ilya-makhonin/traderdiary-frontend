/**
 * Models for Settings container.
 *
 * @author Makhonin I.V.
 */

import {defaultValues} from '../common/DefaultValues'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

export const initialState = {
    get state(): State.ISettingsState {
        return {
            /* START - Reducer Settings default state values for additional fields. */
            inputBrokerCommission: null,
            inputArchiveBill: null,
            inputStartArchiveDate: null,
            inputEndArchiveDate: null,
            inputCentFix: 'Two',

            billList: defaultValues.ServiceStatus,
            /* END - Reducer Settings default state values for additional fields. */
        }
    }
}

export type IPerformInputBrokerCommission = (commission: string) => void
export type IPerformInputArchiveBill = (bill: string | null) => void
export type IPerformInputArchiveStartDate = (startDate: Date | null) => void
export type IPerformInputArchiveEndDate = (endDate: Date | null) => void
export type IPerformArchive = () => void
export type IPerformInputCentFix = (centFixType: Enums.CentFixType) => void
export type IPerformContainerInit = () => void
