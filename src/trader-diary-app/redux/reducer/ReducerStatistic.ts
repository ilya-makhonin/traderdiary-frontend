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
