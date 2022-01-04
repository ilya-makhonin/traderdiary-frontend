import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

import * as ThunkMain from '../../redux/thunk/ThunkMain'
import * as ModelsMain from '../../models/ModelsMain'

interface IStateProps extends State.IMainState {
    test: string
}

export interface IDispatchProps {
    performContainerInit: ModelsMain.IPerformContainerInit,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    const MainState: State.IMainState = ThunkMain.getInstanceReducerState(state)

    return {
        /** Main own state - START */

        // FIXME - hide tslint error

        /** Main own state - END */
        test: '',
    }
}

export const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        performContainerInit: (): void => {
            dispatch(ThunkMain.performContainerInit())
        },
    }
}
