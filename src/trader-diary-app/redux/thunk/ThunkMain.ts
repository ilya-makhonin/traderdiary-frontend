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

import { defaultValues } from '../../common/DefaultValues'

import * as Converters from '../../modules/Converters'

import * as actionMain from '../action/ActionMain'

import * as util from '../../common/Util'

import * as MainMock from '../../mock/MockMain'

const isMockEnabled: boolean = Config.getIsMockEnabled().isEnabledMainMock

export const getInstanceReducerState = (state: State.IRootState): State.IMainState => {
    return state.reducerMain
}

export const performInputMainGoal = (goal: string) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputMainGoal before execute code. */
    /* END - Container Main thunk performInputMainGoal before execute code. */

    dispatch(actionMain.performInputMainGoal(goal))

    /* START - Container Main thunk performInputMainGoal after execute code. */
    /* END - Container Main thunk performInputMainGoal after execute code. */

}

export const performInputMainImage = (image: File| string) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputMainImage before execute code. */
    /* END - Container Main thunk performInputMainImage before execute code. */

    dispatch(actionMain.performInputMainImage(image))

    /* START - Container Main thunk performInputMainImage after execute code. */
    /* END - Container Main thunk performInputMainImage after execute code. */

}

export const performInputNewBillName = (newBill: string) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputNewBillName before execute code. */
    /* END - Container Main thunk performInputNewBillName before execute code. */

    dispatch(actionMain.performInputNewBillName(newBill))

    /* START - Container Main thunk performInputNewBillName after execute code. */
    /* END - Container Main thunk performInputNewBillName after execute code. */

}

export const callGetMain = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk callGetMain before execute code. */
    /* END - Container Main thunk callGetMain before execute code. */

    dispatch(actionMain.callGetMain())

    /* START - Container Main thunk callGetMain after execute code. */
    util.call<any, Models.IMainResponse>(
        'GET',
        {},
        null,
        null,
        util.urlConfig.sprinkler.callGetSprinkler(''),
        Converters.ConverterMain,
        isMockEnabled ? MainMock.callGetMain : null,
        (response: Models.IResponseData<Models.IMainResponse>) => {
            dispatch(actionMain.callGetMainSuccess(response.data))

            {
                dispatch(performInputMainGoal(response.data.mainGoal))
                dispatch(performInputMainImage(response.data.image))
            }
        },
        (error: Models.IError) => {
            dispatch(actionMain.callGetMainFailure(error))
        },
    )
    /* END - Container Main thunk callGetMain after execute code. */

}

export const performInputMainGoalEditOn = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputMainGoalEditOn before execute code. */
    /* END - Container Main thunk performInputMainGoalEditOn before execute code. */

    dispatch(actionMain.performInputMainGoalEditOn())

    /* START - Container Main thunk performInputMainGoalEditOn after execute code. */
    /* END - Container Main thunk performInputMainGoalEditOn after execute code. */

}

export const performInputMainGoalEditOff = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputMainGoalEditOff before execute code. */
    /* END - Container Main thunk performInputMainGoalEditOff before execute code. */

    dispatch(actionMain.performInputMainGoalEditOff())

    /* START - Container Main thunk performInputMainGoalEditOff after execute code. */
    /* END - Container Main thunk performInputMainGoalEditOff after execute code. */

}

export const performInputNewBillOn = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputNewBillOn before execute code. */
    /* END - Container Main thunk performInputNewBillOn before execute code. */

    dispatch(actionMain.performInputNewBillOn())

    /* START - Container Main thunk performInputNewBillOn after execute code. */
    /* END - Container Main thunk performInputNewBillOn after execute code. */

}

export const performInputNewBillOff = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputNewBillOff before execute code. */
    /* END - Container Main thunk performInputNewBillOff before execute code. */

    dispatch(actionMain.performInputNewBillOff())

    /* START - Container Main thunk performInputNewBillOff after execute code. */
    /* END - Container Main thunk performInputNewBillOff after execute code. */

}

export const performContainerInit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performContainerInit before execute code. */
    /* END - Container Main thunk performContainerInit before execute code. */

    dispatch(actionMain.performContainerInit())

    /* START - Container Main thunk performContainerInit after execute code. */
    {
        dispatch(callGetMain())
    }
    /* END - Container Main thunk performContainerInit after execute code. */

}
