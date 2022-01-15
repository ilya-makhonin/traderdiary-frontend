import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

import * as ThunkNote from '../../redux/thunk/ThunkNote'
import * as ThunkAuthorization from '../../redux/thunk/ThunkAuthorization'

import * as ModelsNote from '../../models/ModelsNote'
import * as ModelsAuthorization from '../../models/ModelsAuthorization'

interface IStateProps extends State.INoteState {
    test: string
}

export interface IDispatchProps {
    callGetNote: ModelsNote.ICallGetNote,
    performContainerInit: ModelsNote.IPerformContainerInit,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    const mainState: State.INoteState = ThunkNote.getInstanceReducerState(state)

    return {
        /** Note own state - START */
        note: mainState.note,
        /** Note own state - END */
        test: '',
    }
}

export const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        callGetNote: (): void => {
            dispatch(ThunkNote.callGetNote())
        },
        performContainerInit: (): void => {
            dispatch(ThunkNote.performContainerInit())
        },
    }
}
