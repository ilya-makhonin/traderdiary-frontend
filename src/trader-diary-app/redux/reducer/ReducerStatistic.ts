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
