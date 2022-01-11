/**
 * Thunk of Goal container.
 *
 * @author Makhonin I.V.
 */

import {
    Config,
    GlobalUtil,
} from 'trader-diary-app'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { State } from 'trader-diary-app'

import { defaultValues } from '../../common/DefaultValues'

import * as Converters from '../../modules/Converters'

import * as actionGoal from '../action/ActionGoal'

import * as util from '../../common/Util'

import * as GoalMock from '../../mock/MockGoal'

const isMockEnabled: boolean = Config.getIsMockEnabled().isEnabledGoalMock

export const getInstanceReducerState = (state: State.IRootState): State.IGoalState => {
    return state.reducerGoal
}

export const callGetGoal = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk callGetGoal before execute code. */
    /* END - Container Goal thunk callGetGoal before execute code. */

    dispatch(actionGoal.callGetGoal())

    /* START - Container Goal thunk callGetGoal after execute code. */
    util.call<any, Models.IGoalResponse>(
        'GET',
        {},
        null,
        null,
        util.urlConfig.sprinkler.callGetSprinkler(''),
        Converters.ConverterGoal,
        isMockEnabled ? GoalMock.callGetGoal : null,
        (response: Models.IResponseData<Models.IGoalResponse>) => {
            dispatch(actionGoal.callGetGoalSuccess(response.data))
        },
        (error: Models.IError) => {
            dispatch(actionGoal.callGetGoalFailure(error))
        },
    )
    /* END - Container Goal thunk callGetGoal after execute code. */

}

export const performContainerInit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Goal thunk performContainerInit before execute code. */
    /* END - Container Goal thunk performContainerInit before execute code. */

    dispatch(actionGoal.performContainerInit())

    /* START - Container Goal thunk performContainerInit after execute code. */
    {
        dispatch(callGetGoal())
    }
    /* END - Container Goal thunk performContainerInit after execute code. */

}
