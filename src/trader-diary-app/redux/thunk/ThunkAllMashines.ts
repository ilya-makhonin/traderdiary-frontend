/**
 * Thunk of All Mashines container.
 *
 * @author Makhonin I.V.
 */

import {
    Config,
    GlobalUtil,
} from 'trader-diary-app'

import { Enums } from 'trader-diary-app'
import { Models } from 'trader-diary-app'

import { defaultValues } from '../../models/Models'

import * as Converters from '../../modules/Converters'

import * as actionAllMashines from '../action/ActionAllMashines'

import * as util from '../../common/Util'

import * as AllMashinesMock from '../../mock/MockAllMashines'

const isMockEnabled: boolean = Config.getIsMockEnabled().isEnabledAllMashinesMock

export const getInstanceReducerState = (state: Models.IRootState): Models.IAllMashinesState => {
    return state.reducerAllMashines
}

export const callGetSprinkler = () => (dispatch: Function, getState: () => Models.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container All Mashines thunk performContainerReset before execute code. */
    /* END - Container All Mashines thunk performContainerReset before execute code. */

    dispatch(actionAllMashines.callGetSprinkler())

    /* START - Container All Mashines thunk performContainerReset after execute code. */
    util.fetch<null, Models.ISprinklerResponse[]>(
        'GET',
        null,
        Converters.ConverterCallGetSprinklerRequest,
        util.urlWatering.sprinkler.callGetSprinkler(state.reducerAuthorization.inputToken),
        Converters.ConverterCallGetSprinklerResponse,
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

export const performContainerInit = () => (dispatch: Function, getState: () => Models.IRootState): void => {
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
