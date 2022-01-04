/**
 * Reducer of Main container.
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

import * as actionsMain from '../action/ActionMain'
import * as ModelsMain from '../../models/ModelsMain'

const isDev: boolean = Config.getIsDevelopmentMode()

const handleActionsCustom = handleActions as any

const reducerAuthorized = handleActionsCustom({

    [actionsMain.PERFORM_CONTAINER_INIT]: (state: State.IMainState, action: Models.IAction<actionsMain.PERFORM_CONTAINER_INIT_PAYLOAD>): State.IMainState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsMain.PERFORM_CONTAINER_INIT)

        let result: State.IMainState = {
            ...ModelsMain.initialState.state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsMain.PERFORM_CONTAINER_INIT, 100, isDev)

        return result
    },

}, ModelsMain.initialState.state)

export default reducerAuthorized
