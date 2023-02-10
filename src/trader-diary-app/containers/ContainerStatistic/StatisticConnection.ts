import { Enums } from 'trader-diary-enums'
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
    performInputDate: ModelsStatistic.IPerformInputDate,
    performInputMode: ModelsStatistic.IPerformInputMode,
    performInputTicker: ModelsStatistic.IPerformInputTicker,
    callGetStatisticSummary: ModelsStatistic.ICallGetStatisticSummary,
    callGetStatisticProfit: ModelsStatistic.ICallGetStatisticProfit,
    callGetStatisticLongShort: ModelsStatistic.ICallGetStatisticLongShort,
    callGetTicker: ModelsStatistic.ICallGetTicker,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    const statisticState: State.IStatisticState = ThunkStatistic.getInstanceReducerState(state)

    return {
        /** Statistic own state - START */
        inputMode: statisticState.inputMode,
        inputDatePeriodSelect: statisticState.inputDatePeriodSelect,
        inputStartDate: statisticState.inputStartDate,
        inputEndDate: statisticState.inputEndDate,
        inputTicker: statisticState.inputTicker,
        ticker: statisticState.ticker,
        statisticSummary: statisticState.statisticSummary,
        statisticProfit: statisticState.statisticProfit,
        statisticLongShort: statisticState.statisticLongShort,
        inputDiagramDataList: statisticState.inputDiagramDataList,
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
        performInputDate: (): void => {
            dispatch(ThunkStatistic.performInputDate())
        },
        performInputMode: (inputMode: Enums.StatisticModeType): void => {
            dispatch(ThunkStatistic.performInputMode(inputMode))
        },
        performInputTicker: (inputTicker: string | null): void => {
            dispatch(ThunkStatistic.performInputTicker(inputTicker))
        },
        callGetTicker: (): void => {
            dispatch(ThunkStatistic.callGetTicker())
        },
        callGetStatisticSummary: (): void => {
            dispatch(ThunkStatistic.callGetStatisticSummary())
        },
        callGetStatisticProfit: (): void => {
            dispatch(ThunkStatistic.callGetStatisticProfit())
        },
        callGetStatisticLongShort: (): void => {
            dispatch(ThunkStatistic.callGetStatisticLongShort())
        },
        performContainerInit: (): void => {
            dispatch(ThunkStatistic.performContainerInit())
        },
    }
}
