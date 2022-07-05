import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

import * as ThunkNote from '../../redux/thunk/ThunkNote'

import * as ModelsNote from '../../models/ModelsNote'

interface IStateProps extends State.INoteState {
    test: string
}

export interface IDispatchProps {
    callGetNote: ModelsNote.ICallGetNote,
    performInputNewRow: ModelsNote.IPerformInputNewRow,
    performContainerInit: ModelsNote.IPerformContainerInit,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    const noteState: State.INoteState = ThunkNote.getInstanceReducerState(state)

    return {
        /** Note own state - START */
        inputNewRow: noteState.inputNewRow,
        note: noteState.note,
        /** Note own state - END */
        test: '',
    }
}

export const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        callGetNote: (): void => {
            dispatch(ThunkNote.callGetNote())
        },
        performInputNewRow: (newData: Models.IRowNoteData): void => {
            dispatch(ThunkNote.performInputNewRowData(newData))
        },
        performContainerInit: (): void => {
            dispatch(ThunkNote.performContainerInit())
        },
    }
}
