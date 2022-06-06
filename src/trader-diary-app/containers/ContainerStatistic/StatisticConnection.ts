import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

import * as ThunkStatistic from '../../redux/thunk/ThunkStatistic'

import * as ModelsStatistic from '../../models/ModelsStatistic'

interface IStateProps extends State.IStatisticState {
    test: string
}

export interface IDispatchProps {
    performContainerInit: ModelsStatistic.IPerformContainerInit,
    performInputDatePeriodSelectOn: ModelsStatistic.IPerformInputDatePeriodSelectOn,
    performInputDatePeriodSelectOff: ModelsStatistic.IPerformInputDatePeriodSelectOff,
    performInputStartDate: ModelsStatistic.IPerformInputStartDate,
    performInputEndDate: ModelsStatistic.IPerformInputEndDate,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    const statisticState: State.IStatisticState = ThunkStatistic.getInstanceReducerState(state)

    return {
        /** Statistic own state - START */
        inputDatePeriodSelect: statisticState.inputDatePeriodSelect,
        inputStartDate: statisticState.inputStartDate,
        inputEndDate: statisticState.inputEndDate,
        /** Statistic own state - END */
        test: '',
    }
}

export const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        performInputDatePeriodSelectOn: (): void => {
            dispatch(ThunkStatistic.performInputDatePeriodSelectOn())
        },
        performInputDatePeriodSelectOff: (): void => {
            dispatch(ThunkStatistic.performInputDatePeriodSelectOff())
        },
        performInputStartDate: (inputStartDate: Date | null): void => {
            dispatch(ThunkStatistic.performInputStartDate(inputStartDate))
        },
        performInputEndDate: (inputEndDate: Date | null): void => {
            dispatch(ThunkStatistic.performInputEndDate(inputEndDate))
        },
        performContainerInit: (): void => {
            dispatch(ThunkStatistic.performContainerInit())
        },
    }
}
