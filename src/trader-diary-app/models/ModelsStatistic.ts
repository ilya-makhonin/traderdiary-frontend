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
            inputMode: 'Main',
            inputDatePeriodSelect: defaultValues.boolean,
            inputStartDate: null,
            inputEndDate: null,
            inputTicker: null,
            ticker: defaultValues.ServiceStatus,
            statisticSummary: defaultValues.ServiceStatus,
            statisticProfit: defaultValues.ServiceStatus,
            statisticLongShort: defaultValues.ServiceStatus,
            inputDiagramDataList: null,
            /* END - Reducer Statistic default state values for additional fields. */
        }
    }
}

export type ICallGetStatisticSummary = () => void
export type ICallGetStatisticProfit = () => void
export type ICallGetStatisticLongShort = () => void

export type ICallGetTicker = () => void

export type IPerformInputDatePeriodSelectOn = () => void
export type IPerformInputDatePeriodSelectOff = () => void

export type IPerformInputStartDate = (inputStartDate: Date | null) => void
export type IPerformInputEndDate = (inputEndDate: Date | null) => void
export type IPerformInputDate = () => void

export type IPerformInputMode = (inputMode: Enums.StatisticModeType) => void

export type IPerformInputTicker = (inputTicker: string | null) => void

export type IPerformContainerInit = () => void
