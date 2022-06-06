/**
 * Thunk of BillArchive container.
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

import * as actionBillArchive from '../action/ActionBillArchive'

import * as util from '../../common/Util'

import * as BillArchiveMock from '../../mock/MockBillArchive'

const isMockEnabled: boolean = Config.getIsMockEnabled().isEnabledBillArchiveMock

export const getInstanceReducerState = (state: State.IRootState): State.IBillArchiveState => {
    return state.reducerBillArchive
}

export const callGetBillArchive = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container BillArchive thunk callGetBillArchive before execute code. */
    /* END - Container BillArchive thunk callGetBillArchive before execute code. */

    dispatch(actionBillArchive.callGetBillArchive())

    /* START - Container BillArchive thunk callGetBillArchive after execute code. */
    util.call<any, Models.IBillArchiveResponse>(
        'GET',
        {},
        null,
        null,
        util.urlConfig.sprinkler.callGetSprinkler(''),
        Converters.ConverterBillArchive,
        isMockEnabled ? BillArchiveMock.callGetBillArchiveList : null,
        (response: Models.IResponseData<Models.IBillArchiveResponse>) => {
            dispatch(actionBillArchive.callGetBillArchiveSuccess(response.data))
        },
        (error: Models.IError) => {
            dispatch(actionBillArchive.callGetBillArchiveFailure(error))
        },
    )
    /* END - Container BillArchive thunk callGetBillArchive after execute code. */

}

export const performInputArchiveBillId = (inputArchiveBillId: string) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputArchiveBillId before execute code. */
    /* END - Container Main thunk performInputArchiveBillId before execute code. */

    dispatch(actionBillArchive.performInputArchiveBillId(inputArchiveBillId))

    /* START - Container Main thunk performInputArchiveBillId after execute code. */
    if (inputArchiveBillId.length) {
        dispatch(performInputModalDeleteBillOn())
    }
    /* END - Container Main thunk performInputArchiveBillId after execute code. */

}

export const performInputModalDeleteBillOn = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputModalDeleteBillOn before execute code. */
    /* END - Container Main thunk performInputModalDeleteBillOn before execute code. */

    dispatch(actionBillArchive.performInputModalDeleteBillOn())

    /* START - Container Main thunk performInputModalDeleteBillOn after execute code. */
    /* END - Container Main thunk performInputModalDeleteBillOn after execute code. */

}

export const performInputModalDeleteBillOff = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputModalDeleteBillOff before execute code. */
    /* END - Container Main thunk performInputModalDeleteBillOff before execute code. */

    dispatch(actionBillArchive.performInputModalDeleteBillOff())

    /* START - Container Main thunk performInputModalDeleteBillOff after execute code. */
    dispatch(performInputArchiveBillId(''))
    /* END - Container Main thunk performInputModalDeleteBillOff after execute code. */

}

export const performContainerInit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container BillArchive thunk performContainerInit before execute code. */
    /* END - Container BillArchive thunk performContainerInit before execute code. */

    dispatch(actionBillArchive.performContainerInit())

    /* START - Container BillArchive thunk performContainerInit after execute code. */
    {
        dispatch(callGetBillArchive())
    }
    /* END - Container BillArchive thunk performContainerInit after execute code. */

}
