/**
 * Thunk of Library container.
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

import * as actionLibrary from '../action/ActionLibrary'

import * as util from '../../common/Util'

import * as LibraryMock from '../../mock/MockLibrary'

const isMockEnabled: boolean = Config.getIsMockEnabled().isEnabledLibraryMock

export const getInstanceReducerState = (state: State.IRootState): State.ILibraryState => {
    return state.reducerLibrary
}

export const callGetLibrary = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Library thunk callGetLibrary before execute code. */
    /* END - Container Library thunk callGetLibrary before execute code. */

    dispatch(actionLibrary.callGetLibrary())

    /* START - Container Library thunk callGetLibrary after execute code. */
    util.call<any, Models.ILibraryResponse>(
        'GET',
        {},
        null,
        null,
        util.urlConfig.sprinkler.callGetSprinkler(''),
        Converters.ConverterLibrary,
        isMockEnabled ? LibraryMock.callGetLibrary : null,
        (response: Models.IResponseData<Models.ILibraryResponse>) => {
            dispatch(actionLibrary.callGetLibrarySuccess(response.data))
        },
        (error: Models.IError) => {
            dispatch(actionLibrary.callGetLibraryFailure(error))
        },
    )
    /* END - Container Library thunk callGetLibrary after execute code. */

}

export const performContainerInit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Library thunk performContainerInit before execute code. */
    /* END - Container Library thunk performContainerInit before execute code. */

    dispatch(actionLibrary.performContainerInit())

    /* START - Container Library thunk performContainerInit after execute code. */
    {
        dispatch(callGetLibrary())
    }
    /* END - Container Library thunk performContainerInit after execute code. */

}
