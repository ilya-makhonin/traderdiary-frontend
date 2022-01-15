import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

import * as ThunkGoal from '../../redux/thunk/ThunkGoal'
import * as ThunkAuthorization from '../../redux/thunk/ThunkAuthorization'

import * as ModelsGoal from '../../models/ModelsGoal'
import * as ModelsAuthorization from '../../models/ModelsAuthorization'

interface IStateProps extends State.IGoalState {
    test: string
}

export interface IDispatchProps {
    callGetGoal: ModelsGoal.ICallGetGoal,
    performContainerInit: ModelsGoal.IPerformContainerInit,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    const mainState: State.IGoalState = ThunkGoal.getInstanceReducerState(state)

    return {
        /** Goal own state - START */
        goal: mainState.goal,
        /** Goal own state - END */
        test: '',
    }
}

export const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        callGetGoal: (): void => {
            dispatch(ThunkGoal.callGetGoal())
        },
        performContainerInit: (): void => {
            dispatch(ThunkGoal.performContainerInit())
        },
    }
}
