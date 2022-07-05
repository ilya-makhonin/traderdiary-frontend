/**
 * Thunk of Note container.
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

import * as actionNote from '../action/ActionNote'

import * as util from '../../common/Util'

import * as NoteMock from '../../mock/MockNote'

const isMockEnabled: boolean = Config.getIsMockEnabled().isEnabledNoteMock

export const getInstanceReducerState = (state: State.IRootState): State.INoteState => {
    return state.reducerNote
}

export const callGetNote = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk callGetNote before execute code. */
    /* END - Container Note thunk callGetNote before execute code. */

    dispatch(actionNote.callGetNote())

    /* START - Container Note thunk callGetNote after execute code. */
    util.call<any, Models.INoteResponse>(
        'GET',
        {},
        null,
        null,
        util.urlConfig.sprinkler.callGetSprinkler(''),
        Converters.ConverterNote,
        isMockEnabled ? NoteMock.callGetNote : null,
        (response: Models.IResponseData<Models.INoteResponse>) => {
            dispatch(actionNote.callGetNoteSuccess(response.data))
        },
        (error: Models.IError) => {
            dispatch(actionNote.callGetNoteFailure(error))
        },
    )
    /* END - Container Note thunk callGetNote after execute code. */

}

export const performInputNewRowData = (data: Models.IRowNoteData) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk performInputNewRowData before execute code. */
    /* END - Container Note thunk performInputNewRowData before execute code. */

    dispatch(actionNote.performInputNewRowData(data))

    /* START - Container Note thunk performInputNewRowData after execute code. */
    /* END - Container Note thunk performInputNewRowData after execute code. */

}

export const performContainerInit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Note thunk performContainerInit before execute code. */
    /* END - Container Note thunk performContainerInit before execute code. */

    dispatch(actionNote.performContainerInit())

    /* START - Container Note thunk performContainerInit after execute code. */
    {
        if (!(reducerState.note.data && reducerState.note.data.data.length > 0)) {
            dispatch(callGetNote())
        }
    }
    /* END - Container Note thunk performContainerInit after execute code. */

}
