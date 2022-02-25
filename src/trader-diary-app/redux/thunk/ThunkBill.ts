/**
 * Thunk of Bill container.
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

import * as actionBill from '../action/ActionBill'

import * as util from '../../common/Util'

import * as BillMock from '../../mock/MockBill'

const isMockEnabled: boolean = Config.getIsMockEnabled().isEnabledBillMock

export const getInstanceReducerState = (state: State.IRootState): State.IBillState => {
    return state.reducerBill
}

export const callGetBill = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk callGetBill before execute code. */
    /* END - Container Bill thunk callGetBill before execute code. */

    dispatch(actionBill.callGetBill())

    /* START - Container Bill thunk callGetBill after execute code. */
    util.call<any, Models.IBillResponse>(
        'GET',
        {},
        null,
        null,
        util.urlConfig.sprinkler.callGetSprinkler(''),
        Converters.ConverterBill,
        isMockEnabled ? BillMock.callGetBillList : null,
        (response: Models.IResponseData<Models.IBillResponse>) => {
            dispatch(actionBill.callGetBillSuccess(response.data))
        },
        (error: Models.IError) => {
            dispatch(actionBill.callGetBillFailure(error))
        },
    )
    /* END - Container Bill thunk callGetBill after execute code. */

}

export const performContainerInit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Bill thunk performContainerInit before execute code. */
    /* END - Container Bill thunk performContainerInit before execute code. */

    dispatch(actionBill.performContainerInit())

    /* START - Container Bill thunk performContainerInit after execute code. */
    {
        dispatch(callGetBill())
    }
    /* END - Container Bill thunk performContainerInit after execute code. */

}
