import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

import * as ThunkWatch from '../../redux/thunk/ThunkWatch'
import * as ThunkAuthorization from '../../redux/thunk/ThunkAuthorization'

import * as ModelsWatch from '../../models/ModelsWatch'
import * as ModelsAuthorization from '../../models/ModelsAuthorization'

interface IStateProps extends State.IWatchState {
    test: string
}

export interface IDispatchProps {
    callGetWatch: ModelsWatch.ICallGetWatch,
    performContainerInit: ModelsWatch.IPerformContainerInit,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    const mainState: State.IWatchState = ThunkWatch.getInstanceReducerState(state)

    return {
        /** Watch own state - START */
        watch: mainState.watch,
        /** Watch own state - END */
        test: '',
    }
}

export const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        callGetWatch: (): void => {
            dispatch(ThunkWatch.callGetWatch())
        },
        performContainerInit: (): void => {
            dispatch(ThunkWatch.performContainerInit())
        },
    }
}
