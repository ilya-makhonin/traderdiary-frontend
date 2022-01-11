import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

import * as ThunkLibrary from '../../redux/thunk/ThunkLibrary'
import * as ThunkAuthorization from '../../redux/thunk/ThunkAuthorization'

import * as ModelsLibrary from '../../models/ModelsLibrary'
import * as ModelsAuthorization from '../../models/ModelsAuthorization'

interface IStateProps extends State.ILibraryState {
    test: string
}

export interface IDispatchProps {
    callGetLibrary: ModelsLibrary.ICallGetLibrary,
    performContainerInit: ModelsLibrary.IPerformContainerInit,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    const mainState: State.ILibraryState = ThunkLibrary.getInstanceReducerState(state)

    return {
        /** Library own state - START */
        library: mainState.library,
        /** Library own state - END */
        test: '',
    }
}

export const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        callGetLibrary: (): void => {
            dispatch(ThunkLibrary.callGetLibrary())
        },
        performContainerInit: (): void => {
            dispatch(ThunkLibrary.performContainerInit())
        },
    }
}
