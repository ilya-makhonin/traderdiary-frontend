/**
 * Thunk of Statistic container.
 *
 * @author Makhonin I.V.
 */

import {
    Config,
    GlobalUtil,
} from 'trader-diary-app'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'
import { Schemes } from 'trader-diary-schemes'
import { State } from 'trader-diary-app'

import { defaultValues } from '../../common/DefaultValues'

import * as Converters from '../../modules/Converters'

import * as actionStatistic from '../action/ActionStatistic'

import * as util from '../../common/Util'

import * as StatisticMock from '../../mock/MockStatistic'

const isDev: boolean = Config.getIsDevelopmentMode()
const isMockEnabled: boolean = Config.getIsMockEnabled().isEnabledStatisticMock

export const getInstanceReducerState = (state: State.IRootState): State.IStatisticState => {
    return state.reducerStatistic
}

export const performInputDatePeriodSelectOn = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputDatePeriodSelectOn before execute code. */
    /* END - Container Main thunk performInputDatePeriodSelectOn before execute code. */

    dispatch(actionStatistic.performInputDatePeriodSelectOn())

    /* START - Container Main thunk performInputDatePeriodSelectOn after execute code. */
    /* END - Container Main thunk performInputDatePeriodSelectOn after execute code. */

}

export const performInputDatePeriodSelectOff = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputDatePeriodSelectOff before execute code. */
    /* END - Container Main thunk performInputDatePeriodSelectOff before execute code. */

    dispatch(actionStatistic.performInputDatePeriodSelectOff())

    /* START - Container Main thunk performInputDatePeriodSelectOff after execute code. */
    /* END - Container Main thunk performInputDatePeriodSelectOff after execute code. */

}

export const performInputStartDate = (inputStartDate: Date | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputStartDate before execute code. */
    /* END - Container Main thunk performInputStartDate before execute code. */

    dispatch(actionStatistic.performInputStartDate(inputStartDate))

    /* START - Container Main thunk performInputStartDate after execute code. */
    /* END - Container Main thunk performInputStartDate after execute code. */

}

export const performInputEndDate = (inputEndDate: Date | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputEndDate before execute code. */
    /* END - Container Main thunk performInputEndDate before execute code. */

    dispatch(actionStatistic.performInputEndDate(inputEndDate))

    /* START - Container Main thunk performInputEndDate after execute code. */
    /* END - Container Main thunk performInputEndDate after execute code. */

}

export const performInputDate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputDate before execute code. */
    if (!reducerState.inputStartDate && !reducerState.inputEndDate) {
        return
    }
    /* END - Container Main thunk performInputDate before execute code. */

    dispatch(actionStatistic.performInputDate())

    /* START - Container Main thunk performInputDate after execute code. */
    switch (reducerState.inputMode) {
        case 'Main':
            dispatch(callGetStatisticSummary())
            break
        case 'Stock':
            dispatch(callGetStatisticProfit())
            break
        case 'Long':
            dispatch(callGetStatisticLongShort())
            break
    }
    /* END - Container Main thunk performInputDate after execute code. */

}

export const performInputMode = (inputMode: Enums.StatisticModeType) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputMode before execute code. */
    /* END - Container Main thunk performInputMode before execute code. */

    dispatch(actionStatistic.performInputMode(inputMode))

    /* START - Container Main thunk performInputMode after execute code. */
    switch (inputMode) {
        case 'Main':
            dispatch(callGetStatisticSummary())
            break
        case 'Stock':
            dispatch(callGetStatisticProfit())
        case 'Long':
            dispatch(callGetStatisticLongShort())
            break
    }
    /* END - Container Main thunk performInputMode after execute code. */

}

export const performInputTicker = (inputTicker: string | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputTicker before execute code. */
    /* END - Container Main thunk performInputTicker before execute code. */

    dispatch(actionStatistic.performInputTicker(inputTicker))

    /* START - Container Main thunk performInputTicker after execute code. */
    {
        dispatch(callGetStatisticProfit())
    }
    /* END - Container Main thunk performInputTicker after execute code. */

}

export const performInputDiagramDataList = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputDiagramDataList before execute code. */
    /* END - Container Main thunk performInputDiagramDataList before execute code. */

    let result: Models.IDiagramData[] | null = util.getDiagramData(
        reducerState.inputMode,
        reducerState.statisticSummary.data,
        reducerState.statisticProfit.data,
        reducerState.statisticLongShort.data,
    )

    /* START - Container Main thunk performInputDiagramDataList after execute code. */
    dispatch(actionStatistic.performInputDiagramDataList(result))
    /* END - Container Main thunk performInputDiagramDataList after execute code. */

}

export const callGetTicker = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callGetTicker before execute code. */
    /* END - Container Watch thunk callGetTicker before execute code. */

    dispatch(actionStatistic.callGetTicker())

    /* START - Container Watch thunk callGetTicker after execute code. */
    util.call<
        void,
        Schemes.ICallGetTickerListRequest,
        Schemes.ICallGetTickerListResponse,
        Service.ITickerResponseItem[],
        Service.ITickerRequestParams,
        Schemes.ICallGetTickerListParams
    >({
        converterParams: Converters.ConverterTickerParams,
        urlCall: util.urlConfig.ticker.callGetTickerList(),
        converterResponse: Converters.ConverterTickerResponse,
        onSuccess: (response: Models.IResponseData<Service.ITickerResponseItem[]>) => {
            if (response.data) {
                dispatch(actionStatistic.callGetTickerSuccess(response.data))

                if (response.data.length > 0) {
                    dispatch(performInputTicker(response.data[0].value))
                }
            } else {
                dispatch(actionStatistic.callGetTickerFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionStatistic.callGetTickerFailure(error))
        },
        onResponseMock: StatisticMock.callGetTickerMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callGetTicker after execute code. */

}

export const callGetStatisticSummary = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callGetStatisticSummary before execute code. */
    /* END - Container Watch thunk callGetStatisticSummary before execute code. */

    dispatch(actionStatistic.callGetStatisticSummary())

    /* START - Container Watch thunk callGetStatisticSummary after execute code. */
    util.call<
        void,
        Schemes.ICallGetStatisticSummaryRequest,
        Schemes.ICallGetStatisticSummaryResponse,
        Service.IStatisticSummaryResponse,
        Service.IStatisticSummaryRequestParams,
        Schemes.ICallGetStatisticSummaryParams
    >({
        converterParams: Converters.ConverterStatisticSummaryParams,
        urlCall: util.urlConfig.statistics.callGetStaticticSummary({
            fromDate: reducerState.inputStartDate,
            toDate: reducerState.inputEndDate,
            // TODO - Params
        }),
        converterResponse: Converters.ConverterStatisticSummary,
        onSuccess: (response: Models.IResponseData<Service.IStatisticSummaryResponse>) => {
            if (response.data) {
                dispatch(actionStatistic.callGetStatisticSummarySuccess(response.data))
            } else {
                dispatch(actionStatistic.callGetStatisticSummaryFailure(util.noDataError))
            }

            dispatch(performInputDiagramDataList())
        },
        onError: (error: Service.IError) => {
            dispatch(actionStatistic.callGetStatisticSummaryFailure(error))
        },
        onResponseMock: StatisticMock.callGetStatisticSummaryMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callGetStatisticSummary after execute code. */

}

export const callGetStatisticProfit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callGetStatisticProfit before execute code. */
    if (!reducerState.inputTicker) {
        return
    }
    /* END - Container Watch thunk callGetStatisticProfit before execute code. */

    dispatch(actionStatistic.callGetStatisticProfit())

    /* START - Container Watch thunk callGetStatisticProfit after execute code. */
    util.call<
        void,
        Schemes.ICallGetStatisticProfitRequest,
        Schemes.ICallGetStatisticProfitResponse,
        Service.IStatisticProfitResponse,
        Service.IStatisticProfitRequestParams,
        Schemes.ICallGetStatisticProfitParams
    >({
        converterParams: Converters.ConverterStatisticProfitParams,
        urlCall: util.urlConfig.statistics.callGetStaticticProfit({
            ticker: reducerState.inputTicker,
            fromDate: reducerState.inputStartDate,
            toDate: reducerState.inputEndDate,
            // TODO - Params
        }),
        converterResponse: Converters.ConverterStatisticProfit,
        onSuccess: (response: Models.IResponseData<Service.IStatisticProfitResponse>) => {
            if (response.data) {
                dispatch(actionStatistic.callGetStatisticProfitSuccess(response.data))
            } else {
                dispatch(actionStatistic.callGetStatisticProfitFailure(util.noDataError))
            }

            dispatch(performInputDiagramDataList())
        },
        onError: (error: Service.IError) => {
            dispatch(actionStatistic.callGetStatisticProfitFailure(error))
        },
        onResponseMock: StatisticMock.callGetStatisticProfitMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callGetStatisticProfit after execute code. */

}

export const callGetStatisticLongShort = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callGetStatisticLongShort before execute code. */
    /* END - Container Watch thunk callGetStatisticLongShort before execute code. */

    dispatch(actionStatistic.callGetStatisticLongShort())

    /* START - Container Watch thunk callGetStatisticLongShort after execute code. */
    util.call<
        void,
        Schemes.ICallGetStatisticLongShortRequest,
        Schemes.ICallGetStatisticLongShortResponse,
        Service.IStatisticLongShortResponse,
        Service.IStatisticLongShortRequestParams,
        Schemes.ICallGetStatisticLongShortParams
    >({
        converterParams: Converters.ConverterStatisticLongShortParams,
        urlCall: util.urlConfig.statistics.callGetStaticticLongShort({
            fromDate: reducerState.inputStartDate,
            toDate: reducerState.inputEndDate,
            // TODO - Params
        }),
        converterResponse: Converters.ConverterStatisticLongShort,
        onSuccess: (response: Models.IResponseData<Service.IStatisticLongShortResponse>) => {
            if (response.data) {
                dispatch(actionStatistic.callGetStatisticLongShortSuccess(response.data))
            } else {
                dispatch(actionStatistic.callGetStatisticLongShortFailure(util.noDataError))
            }

            dispatch(performInputDiagramDataList())
        },
        onError: (error: Service.IError) => {
            dispatch(actionStatistic.callGetStatisticLongShortFailure(error))
        },
        onResponseMock: StatisticMock.callGetStatisticLongShortMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callGetStatisticLongShort after execute code. */

}

export const performContainerInit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Statistic thunk performContainerInit before execute code. */
    /* END - Container Statistic thunk performContainerInit before execute code. */

    dispatch(actionStatistic.performContainerInit())

    /* START - Container Statistic thunk performContainerInit after execute code. */
    {
        dispatch(callGetTicker())
        dispatch(callGetStatisticSummary())
    }
    /* END - Container Statistic thunk performContainerInit after execute code. */

}
