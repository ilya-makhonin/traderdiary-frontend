/**
 * Actions of Statistic container.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

export const PERFORM_INPUT_DATE_PERIOD_SELECT_ON: string = 'CONTAINER_STATISTIC_PERFORM_INPUT_DATE_PERIOD_SELECT_ON'
export const PERFORM_INPUT_DATE_PERIOD_SELECT_OFF: string = 'CONTAINER_STATISTIC_PERFORM_INPUT_DATE_PERIOD_SELECT_OFF'

export const PERFORM_INPUT_START_DATE: string = 'CONTAINER_STATISTIC_PERFORM_INPUT_START_DATE'
export const PERFORM_INPUT_END_DATE: string = 'CONTAINER_STATISTIC_PERFORM_INPUT_END_DATE'
export const PERFORM_INPUT_DATE: string = 'CONTAINER_STATISTIC_PERFORM_INPUT_DATE'

export const PERFORM_INPUT_MODE: string = 'CONTAINER_STATISTIC_PERFORM_INPUT_MODE'

export const PERFORM_INPUT_TICKER: string = 'CONTAINER_STATISTIC_PERFORM_INPUT_TICKER'

export const PERFORM_INPUT_DIAGRAM_DATA_LIST: string = 'CONTAINER_STATISTIC_PERFORM_INPUT_DIAGRAM_DATA_LIST'

export const PERFORM_CALL_GET_TICKER: string = 'CONTAINER_STATISTIC_PERFORM_CALL_GET_TICKER'
export const PERFORM_CALL_GET_TICKER_SUCCESS: string = 'CONTAINER_STATISTIC_PERFORM_CALL_GET_TICKER_SUCCESS'
export const PERFORM_CALL_GET_TICKER_FAILURE: string = 'CONTAINER_STATISTIC_PERFORM_CALL_GET_TICKER_FAILURE'

export const PERFORM_CALL_GET_STATISTIC_SUMMARY: string = 'CONTAINER_STATISTIC_PERFORM_CALL_GET_STATISTIC_SUMMARY'
export const PERFORM_CALL_GET_STATISTIC_SUMMARY_SUCCESS: string = 'CONTAINER_STATISTIC_PERFORM_CALL_GET_STATISTIC_SUMMARY_SUCCESS'
export const PERFORM_CALL_GET_STATISTIC_SUMMARY_FAILURE: string = 'CONTAINER_STATISTIC_PERFORM_CALL_GET_STATISTIC_SUMMARY_FAILURE'

export const PERFORM_CALL_GET_STATISTIC_PROFIT: string = 'CONTAINER_STATISTIC_PERFORM_CALL_GET_STATISTIC_PROFIT'
export const PERFORM_CALL_GET_STATISTIC_PROFIT_SUCCESS: string = 'CONTAINER_STATISTIC_PERFORM_CALL_GET_STATISTIC_PROFIT_SUCCESS'
export const PERFORM_CALL_GET_STATISTIC_PROFIT_FAILURE: string = 'CONTAINER_STATISTIC_PERFORM_CALL_GET_STATISTIC_PROFIT_FAILURE'

export const PERFORM_CALL_GET_STATISTIC_LONG_SHORT: string = 'CONTAINER_STATISTIC_PERFORM_CALL_GET_STATISTIC_LONG_SHORT'
export const PERFORM_CALL_GET_STATISTIC_LONG_SHORT_SUCCESS: string = 'CONTAINER_STATISTIC_PERFORM_CALL_GET_STATISTIC_LONG_SHORT_SUCCESS'
export const PERFORM_CALL_GET_STATISTIC_LONG_SHORT_FAILURE: string = 'CONTAINER_STATISTIC_PERFORM_CALL_GET_STATISTIC_LONG_SHORT_FAILURE'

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

export type PERFORM_INPUT_DATE_PAYLOAD = {}
export const performInputDate = (): Models.IAction<PERFORM_INPUT_DATE_PAYLOAD> => ({
    type: PERFORM_INPUT_DATE,
    payload: {},
})

export type PERFORM_INPUT_MODE_PAYLOAD = { inputMode: Enums.StatisticModeType }
export const performInputMode = (inputMode: Enums.StatisticModeType): Models.IAction<PERFORM_INPUT_MODE_PAYLOAD> => ({
    type: PERFORM_INPUT_MODE,
    payload: {
        inputMode: inputMode,
    },
})

export type PERFORM_INPUT_TICKER_PAYLOAD = { inputTicker: string | null }
export const performInputTicker = (inputTicker: string | null): Models.IAction<PERFORM_INPUT_TICKER_PAYLOAD> => ({
    type: PERFORM_INPUT_TICKER,
    payload: {
        inputTicker: inputTicker,
    },
})

export type PERFORM_INPUT_DIAGRAM_DATA_LIST_PAYLOAD = { inputDataList: Models.IDiagramData[] | null }
export const performInputDiagramDataList = (inputDataList: Models.IDiagramData[] | null): Models.IAction<PERFORM_INPUT_DIAGRAM_DATA_LIST_PAYLOAD> => ({
    type: PERFORM_INPUT_DIAGRAM_DATA_LIST,
    payload: {
        inputDataList: inputDataList,
    },
})

export type PERFORM_CALL_GET_TICKER_PAYLOAD = {}
export const callGetTicker = (): Models.IAction<PERFORM_CALL_GET_TICKER_PAYLOAD> => ({
    type: PERFORM_CALL_GET_TICKER,
    payload: {},
})

export type PERFORM_CALL_GET_TICKER_SUCCESS_PAYLOAD = { data: Service.ITickerResponseItem[] }
export const callGetTickerSuccess = (data: Service.ITickerResponseItem[]): Models.IAction<PERFORM_CALL_GET_TICKER_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_TICKER_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_TICKER_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetTickerFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_TICKER_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_TICKER_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_GET_STATISTIC_SUMMARY_PAYLOAD = {}
export const callGetStatisticSummary = (): Models.IAction<PERFORM_CALL_GET_STATISTIC_SUMMARY_PAYLOAD> => ({
    type: PERFORM_CALL_GET_STATISTIC_SUMMARY,
    payload: {},
})

export type PERFORM_CALL_GET_STATISTIC_SUMMARY_SUCCESS_PAYLOAD = { data: Service.IStatisticSummaryResponse }
export const callGetStatisticSummarySuccess = (data: Service.IStatisticSummaryResponse): Models.IAction<PERFORM_CALL_GET_STATISTIC_SUMMARY_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_STATISTIC_SUMMARY_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_STATISTIC_SUMMARY_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetStatisticSummaryFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_STATISTIC_SUMMARY_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_STATISTIC_SUMMARY_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_GET_STATISTIC_PROFIT_PAYLOAD = {}
export const callGetStatisticProfit = (): Models.IAction<PERFORM_CALL_GET_STATISTIC_PROFIT_PAYLOAD> => ({
    type: PERFORM_CALL_GET_STATISTIC_PROFIT,
    payload: {},
})

export type PERFORM_CALL_GET_STATISTIC_PROFIT_SUCCESS_PAYLOAD = { data: Service.IStatisticProfitResponse }
export const callGetStatisticProfitSuccess = (data: Service.IStatisticProfitResponse): Models.IAction<PERFORM_CALL_GET_STATISTIC_PROFIT_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_STATISTIC_PROFIT_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_STATISTIC_PROFIT_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetStatisticProfitFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_STATISTIC_PROFIT_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_STATISTIC_PROFIT_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CALL_GET_STATISTIC_LONG_SHORT_PAYLOAD = {}
export const callGetStatisticLongShort = (): Models.IAction<PERFORM_CALL_GET_STATISTIC_LONG_SHORT_PAYLOAD> => ({
    type: PERFORM_CALL_GET_STATISTIC_LONG_SHORT,
    payload: {},
})

export type PERFORM_CALL_GET_STATISTIC_LONG_SHORT_SUCCESS_PAYLOAD = { data: Service.IStatisticLongShortResponse }
export const callGetStatisticLongShortSuccess = (data: Service.IStatisticLongShortResponse): Models.IAction<PERFORM_CALL_GET_STATISTIC_LONG_SHORT_SUCCESS_PAYLOAD> => ({
    type: PERFORM_CALL_GET_STATISTIC_LONG_SHORT_SUCCESS,
    payload: {
        data: data,
    },
})

export type PERFORM_CALL_GET_STATISTIC_LONG_SHORT_FAILURE_PAYLOAD = { error: Service.IError }
export const callGetStatisticLongShortFailure = (error: Service.IError): Models.IAction<PERFORM_CALL_GET_STATISTIC_LONG_SHORT_FAILURE_PAYLOAD> => ({
    type: PERFORM_CALL_GET_STATISTIC_LONG_SHORT_FAILURE,
    payload: {
        error: error,
    },
})

export type PERFORM_CONTAINER_INIT_PAYLOAD = { /** TYPING */ }
export const performContainerInit = (): Models.IAction<PERFORM_CONTAINER_INIT_PAYLOAD> => ({
    type: PERFORM_CONTAINER_INIT,
    payload: { /** DATA WHILE INITIAL */ },
})
