/**
 * Actions of Statistic container.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

export const PERFORM_INPUT_DATE_PERIOD_SELECT_ON: string = 'CONTAINER_STATISTIC_PERFORM_INPUT_DATE_PERIOD_SELECT_ON'
export const PERFORM_INPUT_DATE_PERIOD_SELECT_OFF: string = 'CONTAINER_STATISTIC_PERFORM_INPUT_DATE_PERIOD_SELECT_OFF'

export const PERFORM_INPUT_START_DATE: string = 'CONTAINER_STATISTIC_PERFORM_INPUT_START_DATE'
export const PERFORM_INPUT_END_DATE: string = 'CONTAINER_STATISTIC_PERFORM_INPUT_END_DATE'

export const PERFORM_CONTAINER_INIT: string = 'CONTAINER_STATISTIC_PERFORM_CONTAINER_INIT'

export type PERFORM_INPUT_DATE_PERIOD_SELECT_ON_PAYLOAD = { inputDatePeriodSelect: boolean }
export const performInputDatePeriodSelectOn = (): Models.IAction<PERFORM_INPUT_DATE_PERIOD_SELECT_ON_PAYLOAD> => ({
    type: PERFORM_INPUT_DATE_PERIOD_SELECT_ON,
    payload: {
        inputDatePeriodSelect: true,
    },
})

export type PERFORM_INPUT_DATE_PERIOD_SELECT_OFF_PAYLOAD = { inputDatePeriodSelect: boolean }
export const performInputDatePeriodSelectOff = (): Models.IAction<PERFORM_INPUT_DATE_PERIOD_SELECT_OFF_PAYLOAD> => ({
    type: PERFORM_INPUT_DATE_PERIOD_SELECT_OFF,
    payload: {
        inputDatePeriodSelect: false,
    },
})

export type PERFORM_INPUT_START_DATE_PAYLOAD = { inputStartDate: Date | null }
export const performInputStartDate = (inputStartDate: Date | null): Models.IAction<PERFORM_INPUT_START_DATE_PAYLOAD> => ({
    type: PERFORM_INPUT_START_DATE,
    payload: {
        inputStartDate: inputStartDate,
    },
})

export type PERFORM_INPUT_END_DATE_PAYLOAD = { inputEndDate: Date | null }
export const performInputEndDate = (inputEndDate: Date | null): Models.IAction<PERFORM_INPUT_END_DATE_PAYLOAD> => ({
    type: PERFORM_INPUT_END_DATE,
    payload: {
        inputEndDate: inputEndDate,
    },
})

export type PERFORM_CONTAINER_INIT_PAYLOAD = { /** TYPING */ }
export const performContainerInit = (): Models.IAction<PERFORM_CONTAINER_INIT_PAYLOAD> => ({
    type: PERFORM_CONTAINER_INIT,
    payload: { /** DATA WHILE INITIAL */ },
})
