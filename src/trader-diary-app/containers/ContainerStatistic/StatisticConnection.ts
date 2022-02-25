import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

import * as ThunkStatistic from '../../redux/thunk/ThunkStatistic'

import * as ModelsStatistic from '../../models/ModelsStatistic'

interface IStateProps extends State.IStatisticState {
    test: string
}

export interface IDispatchProps {
    performContainerInit: ModelsStatistic.IPerformContainerInit,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    const statisticState: State.IStatisticState = ThunkStatistic.getInstanceReducerState(state)

    return {
        /** Statistic own state - START */
        /** Statistic own state - END */
        test: '',
    }
}

export const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        performContainerInit: (): void => {
            dispatch(ThunkStatistic.performContainerInit())
        },
    }
}
