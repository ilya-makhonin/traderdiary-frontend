/**
 * Thunk of Settings container.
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

import * as actionSettings from '../action/ActionSettings'

import * as util from '../../common/Util'

import * as SettingsMock from '../../mock/MockSettings'

const isMockEnabled: boolean = Config.getIsMockEnabled().isEnabledSettingsMock

export const getInstanceReducerState = (state: State.IRootState): State.ISettingsState => {
    return state.reducerSettings
}

export const performInputBrokerCommission = (commission: string) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Settings thunk performInputBrokerCommission before execute code. */
    /* END - Container Settings thunk performInputBrokerCommission before execute code. */

    dispatch(actionSettings.performInputBrokerCommission(commission))

    /* START - Container Settings thunk performInputBrokerCommission after execute code. */
    /* END - Container Settings thunk performInputBrokerCommission after execute code. */

}

export const performInputArchiveBill = (bill: string) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Settings thunk performInputArchiveBill before execute code. */
    /* END - Container Settings thunk performInputArchiveBill before execute code. */

    dispatch(actionSettings.performInputArchiveBill(bill))

    /* START - Container Settings thunk performInputArchiveBill after execute code. */
    /* END - Container Settings thunk performInputArchiveBill after execute code. */

}

export const performInputArchiveStartDate = (startDate: Date) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Settings thunk performInputArchiveStartDate before execute code. */
    /* END - Container Settings thunk performInputArchiveStartDate before execute code. */

    dispatch(actionSettings.performInputArchiveStartDate(startDate))

    /* START - Container Settings thunk performInputArchiveStartDate after execute code. */
    /* END - Container Settings thunk performInputArchiveStartDate after execute code. */

}

export const performInputArchiveEndDate = (endDate: Date) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Settings thunk performInputArchiveEndDate before execute code. */
    /* END - Container Settings thunk performInputArchiveEndDate before execute code. */

    dispatch(actionSettings.performInputArchiveEndDate(endDate))

    /* START - Container Settings thunk performInputArchiveEndDate after execute code. */
    /* END - Container Settings thunk performInputArchiveEndDate after execute code. */

}

export const performArchive = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Settings thunk performArchive before execute code. */
    /* END - Container Settings thunk performArchive before execute code. */

    dispatch(actionSettings.performArchive())

    /* START - Container Settings thunk performArchive after execute code. */
    /* END - Container Settings thunk performArchive after execute code. */

}

export const performInputCentFix = (centFixType: Enums.CentFixType) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Settings thunk performInputCentFix before execute code. */
    /* END - Container Settings thunk performInputCentFix before execute code. */

    dispatch(actionSettings.performInputCentFix(centFixType))

    /* START - Container Settings thunk performInputCentFix after execute code. */
    /* END - Container Settings thunk performInputCentFix after execute code. */

}

export const performContainerInit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Settings thunk performContainerInit before execute code. */
    /* END - Container Settings thunk performContainerInit before execute code. */

    dispatch(actionSettings.performContainerInit())

    /* START - Container Settings thunk performContainerInit after execute code. */
    /* END - Container Settings thunk performContainerInit after execute code. */

}
