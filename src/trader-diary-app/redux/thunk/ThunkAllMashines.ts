/**
 * Thunk of All Mashines container.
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

import * as actionAllMashines from '../action/ActionAllMashines'

import * as util from '../../common/Util'

import * as AllMashinesMock from '../../mock/MockAllMashines'

const isMockEnabled: boolean = Config.getIsMockEnabled().isEnabledAllMashinesMock

export const getInstanceReducerState = (state: State.IRootState): State.IAllMashinesState => {
    return state.reducerAllMashines
}

export const callGetSprinkler = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container All Mashines thunk performContainerReset before execute code. */
    /* END - Container All Mashines thunk performContainerReset before execute code. */

    dispatch(actionAllMashines.callGetSprinkler())

    /* START - Container All Mashines thunk performContainerReset after execute code. */
    util.call<null, Models.ISprinklerResponse[]>(
        'GET',
        null,
        null,
        null,
        util.urlConfig.sprinkler.callGetSprinkler(''),
        null,
        isMockEnabled ? AllMashinesMock.callGetSprinkler : null,
        (response: Models.IResponseData<Models.ISprinklerResponse[]>) => {
            dispatch(actionAllMashines.callGetSprinklerSuccess(response.data))
        },
        (error: Models.IError) => {
            dispatch(actionAllMashines.callGetSprinklerFailure(error))
        },
    )
    /* END - Container All Mashines thunk performContainerReset after execute code. */

}

export const performContainerInit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container All Mashines thunk performContainerInit before execute code. */
    /* END - Container All Mashines thunk performContainerInit before execute code. */

    dispatch(actionAllMashines.performContainerInit())

    /* START - Container All Mashines thunk performContainerInit after execute code. */
    {
        dispatch(callGetSprinkler())
    }
    /* END - Container All Mashines thunk performContainerInit after execute code. */

}
