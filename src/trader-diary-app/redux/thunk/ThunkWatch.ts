/**
 * Thunk of Watch container.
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

import * as actionWatch from '../action/ActionWatch'

import * as util from '../../common/Util'

import * as WatchMock from '../../mock/MockWatch'

const isMockEnabled: boolean = Config.getIsMockEnabled().isEnabledWatchMock

export const getInstanceReducerState = (state: State.IRootState): State.IWatchState => {
    return state.reducerWatch
}

export const callGetWatch = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callGetWatch before execute code. */
    /* END - Container Watch thunk callGetWatch before execute code. */

    dispatch(actionWatch.callGetWatch())

    /* START - Container Watch thunk callGetWatch after execute code. */
    util.call<any, Models.IWatchResponse>(
        'GET',
        {},
        null,
        null,
        util.urlConfig.sprinkler.callGetSprinkler(''),
        Converters.ConverterWatch,
        isMockEnabled ? WatchMock.callGetWatch : null,
        (response: Models.IResponseData<Models.IWatchResponse>) => {
            dispatch(actionWatch.callGetWatchSuccess(response.data))
        },
        (error: Models.IError) => {
            dispatch(actionWatch.callGetWatchFailure(error))
        },
    )
    /* END - Container Watch thunk callGetWatch after execute code. */

}

export const performContainerInit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk performContainerInit before execute code. */
    /* END - Container Watch thunk performContainerInit before execute code. */

    dispatch(actionWatch.performContainerInit())

    /* START - Container Watch thunk performContainerInit after execute code. */
    {
        dispatch(callGetWatch())
    }
    /* END - Container Watch thunk performContainerInit after execute code. */

}
