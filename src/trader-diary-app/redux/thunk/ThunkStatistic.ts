/**
 * Thunk of Statistic container.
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

import * as actionStatistic from '../action/ActionStatistic'

import * as util from '../../common/Util'

import * as StatisticMock from '../../mock/MockStatistic'

const isMockEnabled: boolean = Config.getIsMockEnabled().isEnabledStatisticMock

export const getInstanceReducerState = (state: State.IRootState): State.IStatisticState => {
    return state.reducerStatistic
}

export const performInputDatePeriodSelectOn = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputDatePeriodSelectOn before execute code. */
    /* END - Container Main thunk performInputDatePeriodSelectOn before execute code. */

    dispatch(actionStatistic.performInputDatePeriodSelectOn())

    /* START - Container Main thunk performInputDatePeriodSelectOn after execute code. */
    /* END - Container Main thunk performInputDatePeriodSelectOn after execute code. */

}

export const performInputDatePeriodSelectOff = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputDatePeriodSelectOff before execute code. */
    /* END - Container Main thunk performInputDatePeriodSelectOff before execute code. */

    dispatch(actionStatistic.performInputDatePeriodSelectOff())

    /* START - Container Main thunk performInputDatePeriodSelectOff after execute code. */
    /* END - Container Main thunk performInputDatePeriodSelectOff after execute code. */

}

export const performInputStartDate = (inputStartDate: Date | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputStartDate before execute code. */
    /* END - Container Main thunk performInputStartDate before execute code. */

    dispatch(actionStatistic.performInputStartDate(inputStartDate))

    /* START - Container Main thunk performInputStartDate after execute code. */
    /* END - Container Main thunk performInputStartDate after execute code. */

}

export const performInputEndDate = (inputEndDate: Date | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputEndDate before execute code. */
    /* END - Container Main thunk performInputEndDate before execute code. */

    dispatch(actionStatistic.performInputEndDate(inputEndDate))

    /* START - Container Main thunk performInputEndDate after execute code. */
    /* END - Container Main thunk performInputEndDate after execute code. */

}

export const performContainerInit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Statistic thunk performContainerInit before execute code. */
    /* END - Container Statistic thunk performContainerInit before execute code. */

    dispatch(actionStatistic.performContainerInit())

    /* START - Container Statistic thunk performContainerInit after execute code. */
    /* END - Container Statistic thunk performContainerInit after execute code. */

}
