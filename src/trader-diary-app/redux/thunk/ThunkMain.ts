/**
 * Thunk of Main container.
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

import { defaultValues } from '../../models/Models'

import * as Converters from '../../modules/Converters'

import * as actionMain from '../action/ActionMain'

import * as util from '../../common/Util'

// import * as MainMock from '../../mock/MockMain'

const isMockEnabled: boolean = Config.getIsMockEnabled().isEnabledMainMock

export const getInstanceReducerState = (state: State.IRootState): State.IMainState => {
    return state.reducerMain
}

export const performContainerInit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performContainerInit before execute code. */
    /* END - Container Main thunk performContainerInit before execute code. */

    dispatch(actionMain.performContainerInit())

    /* START - Container Main thunk performContainerInit after execute code. */
    /* END - Container Main thunk performContainerInit after execute code. */

}
