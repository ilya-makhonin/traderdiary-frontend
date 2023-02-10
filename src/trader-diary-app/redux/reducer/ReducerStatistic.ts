/**
 * Reducer of Statistic container.
 *
 * @author Makhonin I.V.
 */

import { handleActions } from 'redux-actions'

import {
    Config,
    GlobalUtil,
} from 'trader-diary-app'

import { Models } from 'trader-diary-models'
import { State } from 'trader-diary-app'

import * as actionsStatistic from '../action/ActionStatistic'
import * as ModelsStatistic from '../../models/ModelsStatistic'

const isDev: boolean = Config.getIsDevelopmentMode()

const handleActionsCustom = handleActions as any

const reducerAuthorized = handleActionsCustom({

    [actionsStatistic.PERFORM_INPUT_DATE_PERIOD_SELECT_ON]: (state: State.IStatisticState, action: Models.IAction<actionsStatistic.PERFORM_INPUT_DATE_PERIOD_SELECT_ON_PAYLOAD>): State.IStatisticState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsStatistic.PERFORM_INPUT_DATE_PERIOD_SELECT_ON)

        let result: State.IStatisticState = {
            ...state,
            inputDatePeriodSelect: action.payload.inputDatePeriodSelect,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsStatistic.PERFORM_INPUT_DATE_PERIOD_SELECT_ON, 100, isDev)

        return result
    },

    [actionsStatistic.PERFORM_INPUT_DATE_PERIOD_SELECT_OFF]: (state: State.IStatisticState, action: Models.IAction<actionsStatistic.PERFORM_INPUT_DATE_PERIOD_SELECT_OFF_PAYLOAD>): State.IStatisticState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsStatistic.PERFORM_INPUT_DATE_PERIOD_SELECT_OFF)

        let result: State.IStatisticState = {
            ...state,
            inputDatePeriodSelect: action.payload.inputDatePeriodSelect,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsStatistic.PERFORM_INPUT_DATE_PERIOD_SELECT_OFF, 100, isDev)

        return result
    },

    [actionsStatistic.PERFORM_INPUT_START_DATE]: (state: State.IStatisticState, action: Models.IAction<actionsStatistic.PERFORM_INPUT_START_DATE_PAYLOAD>): State.IStatisticState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsStatistic.PERFORM_INPUT_START_DATE)

        let result: State.IStatisticState = {
            ...state,
            inputStartDate: action.payload.inputStartDate,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsStatistic.PERFORM_INPUT_START_DATE, 100, isDev)

        return result
    },

    [actionsStatistic.PERFORM_INPUT_END_DATE]: (state: State.IStatisticState, action: Models.IAction<actionsStatistic.PERFORM_INPUT_END_DATE_PAYLOAD>): State.IStatisticState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsStatistic.PERFORM_INPUT_END_DATE)

        let result: State.IStatisticState = {
            ...state,
            inputEndDate: action.payload.inputEndDate,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsStatistic.PERFORM_INPUT_END_DATE, 100, isDev)

        return result
    },

    [actionsStatistic.PERFORM_INPUT_DATE]: (state: State.IStatisticState, action: Models.IAction<actionsStatistic.PERFORM_INPUT_DATE_PAYLOAD>): State.IStatisticState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsStatistic.PERFORM_INPUT_DATE)

        let result: State.IStatisticState = {
            ...state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsStatistic.PERFORM_INPUT_DATE, 100, isDev)

        return result
    },

    [actionsStatistic.PERFORM_INPUT_MODE]: (state: State.IStatisticState, action: Models.IAction<actionsStatistic.PERFORM_INPUT_MODE_PAYLOAD>): State.IStatisticState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsStatistic.PERFORM_INPUT_MODE)

        let result: State.IStatisticState = {
            ...state,
            inputMode: action.payload.inputMode,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsStatistic.PERFORM_INPUT_MODE, 100, isDev)

        return result
    },

    [actionsStatistic.PERFORM_INPUT_TICKER]: (state: State.IStatisticState, action: Models.IAction<actionsStatistic.PERFORM_INPUT_TICKER_PAYLOAD>): State.IStatisticState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsStatistic.PERFORM_INPUT_TICKER)

        let result: State.IStatisticState = {
            ...state,
            inputTicker: action.payload.inputTicker,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsStatistic.PERFORM_INPUT_TICKER, 100, isDev)

        return result
    },

    [actionsStatistic.PERFORM_INPUT_DIAGRAM_DATA_LIST]: (state: State.IStatisticState, action: Models.IAction<actionsStatistic.PERFORM_INPUT_DIAGRAM_DATA_LIST_PAYLOAD>): State.IStatisticState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsStatistic.PERFORM_INPUT_DIAGRAM_DATA_LIST)

        let result: State.IStatisticState = {
            ...state,
            inputDiagramDataList: action.payload.inputDataList,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsStatistic.PERFORM_INPUT_DIAGRAM_DATA_LIST, 100, isDev)

        return result
    },

    [actionsStatistic.PERFORM_CALL_GET_TICKER]: (state: State.IStatisticState, action: Models.IAction<actionsStatistic.PERFORM_CALL_GET_TICKER_PAYLOAD>): State.IStatisticState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_TICKER)

        let result: State.IStatisticState = {
            ...state,
            ticker: {
                ...state.ticker,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_TICKER, 100, isDev)

        return result
    },

    [actionsStatistic.PERFORM_CALL_GET_TICKER_SUCCESS]: (state: State.IStatisticState, action: Models.IAction<actionsStatistic.PERFORM_CALL_GET_TICKER_SUCCESS_PAYLOAD>): State.IStatisticState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_TICKER_SUCCESS)

        let result: State.IStatisticState = {
            ...state,
            ticker: {
                ...state.ticker,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_TICKER_SUCCESS, 100, isDev)

        return result
    },

    [actionsStatistic.PERFORM_CALL_GET_TICKER_FAILURE]: (state: State.IStatisticState, action: Models.IAction<actionsStatistic.PERFORM_CALL_GET_TICKER_FAILURE_PAYLOAD>): State.IStatisticState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_TICKER_FAILURE)

        let result: State.IStatisticState = {
            ...state,
            ticker: {
                ...state.ticker,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_TICKER_FAILURE, 100, isDev)

        return result
    },

    [actionsStatistic.PERFORM_CALL_GET_STATISTIC_SUMMARY]: (state: State.IStatisticState, action: Models.IAction<actionsStatistic.PERFORM_CALL_GET_STATISTIC_SUMMARY_PAYLOAD>): State.IStatisticState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_STATISTIC_SUMMARY)

        let result: State.IStatisticState = {
            ...state,
            statisticSummary: {
                ...state.statisticSummary,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_STATISTIC_SUMMARY, 100, isDev)

        return result
    },

    [actionsStatistic.PERFORM_CALL_GET_STATISTIC_SUMMARY_SUCCESS]: (state: State.IStatisticState, action: Models.IAction<actionsStatistic.PERFORM_CALL_GET_STATISTIC_SUMMARY_SUCCESS_PAYLOAD>): State.IStatisticState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_STATISTIC_SUMMARY_SUCCESS)

        let result: State.IStatisticState = {
            ...state,
            statisticSummary: {
                ...state.statisticSummary,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_STATISTIC_SUMMARY_SUCCESS, 100, isDev)

        return result
    },

    [actionsStatistic.PERFORM_CALL_GET_STATISTIC_SUMMARY_FAILURE]: (state: State.IStatisticState, action: Models.IAction<actionsStatistic.PERFORM_CALL_GET_STATISTIC_SUMMARY_FAILURE_PAYLOAD>): State.IStatisticState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_STATISTIC_SUMMARY_FAILURE)

        let result: State.IStatisticState = {
            ...state,
            statisticSummary: {
                ...state.statisticSummary,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_STATISTIC_SUMMARY_FAILURE, 100, isDev)

        return result
    },

    [actionsStatistic.PERFORM_CALL_GET_STATISTIC_PROFIT]: (state: State.IStatisticState, action: Models.IAction<actionsStatistic.PERFORM_CALL_GET_STATISTIC_PROFIT_PAYLOAD>): State.IStatisticState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_STATISTIC_PROFIT)

        let result: State.IStatisticState = {
            ...state,
            statisticProfit: {
                ...state.statisticProfit,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_STATISTIC_PROFIT, 100, isDev)

        return result
    },

    [actionsStatistic.PERFORM_CALL_GET_STATISTIC_PROFIT_SUCCESS]: (state: State.IStatisticState, action: Models.IAction<actionsStatistic.PERFORM_CALL_GET_STATISTIC_PROFIT_SUCCESS_PAYLOAD>): State.IStatisticState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_STATISTIC_PROFIT_SUCCESS)

        let result: State.IStatisticState = {
            ...state,
            statisticProfit: {
                ...state.statisticProfit,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_STATISTIC_PROFIT_SUCCESS, 100, isDev)

        return result
    },

    [actionsStatistic.PERFORM_CALL_GET_STATISTIC_PROFIT_FAILURE]: (state: State.IStatisticState, action: Models.IAction<actionsStatistic.PERFORM_CALL_GET_STATISTIC_PROFIT_FAILURE_PAYLOAD>): State.IStatisticState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_STATISTIC_PROFIT_FAILURE)

        let result: State.IStatisticState = {
            ...state,
            statisticProfit: {
                ...state.statisticProfit,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_STATISTIC_PROFIT_FAILURE, 100, isDev)

        return result
    },

    [actionsStatistic.PERFORM_CALL_GET_STATISTIC_LONG_SHORT]: (state: State.IStatisticState, action: Models.IAction<actionsStatistic.PERFORM_CALL_GET_STATISTIC_LONG_SHORT_PAYLOAD>): State.IStatisticState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_STATISTIC_LONG_SHORT)

        let result: State.IStatisticState = {
            ...state,
            statisticLongShort: {
                ...state.statisticLongShort,
                phase: 'InProgress',
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_STATISTIC_LONG_SHORT, 100, isDev)

        return result
    },

    [actionsStatistic.PERFORM_CALL_GET_STATISTIC_LONG_SHORT_SUCCESS]: (state: State.IStatisticState, action: Models.IAction<actionsStatistic.PERFORM_CALL_GET_STATISTIC_LONG_SHORT_SUCCESS_PAYLOAD>): State.IStatisticState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_STATISTIC_LONG_SHORT_SUCCESS)

        let result: State.IStatisticState = {
            ...state,
            statisticLongShort: {
                ...state.statisticLongShort,
                phase: 'Success',
                date: new Date(),
                data: action.payload.data,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_STATISTIC_LONG_SHORT_SUCCESS, 100, isDev)

        return result
    },

    [actionsStatistic.PERFORM_CALL_GET_STATISTIC_LONG_SHORT_FAILURE]: (state: State.IStatisticState, action: Models.IAction<actionsStatistic.PERFORM_CALL_GET_STATISTIC_LONG_SHORT_FAILURE_PAYLOAD>): State.IStatisticState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_STATISTIC_LONG_SHORT_FAILURE)

        let result: State.IStatisticState = {
            ...state,
            statisticLongShort: {
                ...state.statisticLongShort,
                phase: 'Failure',
                date: new Date(),
                error: action.payload.error,
            }
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsStatistic.PERFORM_CALL_GET_STATISTIC_LONG_SHORT_FAILURE, 100, isDev)

        return result
    },

    [actionsStatistic.PERFORM_CONTAINER_INIT]: (state: State.IStatisticState, action: Models.IAction<actionsStatistic.PERFORM_CONTAINER_INIT_PAYLOAD>): State.IStatisticState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsStatistic.PERFORM_CONTAINER_INIT)

        let result: State.IStatisticState = {
            ...ModelsStatistic.initialState.state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsStatistic.PERFORM_CONTAINER_INIT, 100, isDev)

        return result
    },

}, ModelsStatistic.initialState.state)

export default reducerAuthorized
