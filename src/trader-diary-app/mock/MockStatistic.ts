/**
 * Mock data for Statistic container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'
import { Schemes } from 'trader-diary-schemes'

import { defaultValues } from '../common/DefaultValues'

import { Config } from 'trader-diary-app'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetStatisticTimeout: number = 200

export const callGetStatistic = (
    success: (response: Models.IResponseData<Schemes.IStatisticResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Schemes.IStatisticResponse = {
        data: [
            {
                id: 'Statistic-Response-Item-1',
                title: 'Балансное перекрытие',
                value: 5,
            },
            {
                id: 'Statistic-Response-Item-2',
                title: 'Убыточные сделки',
                value: 5,
            },
            {
                id: 'Statistic-Response-Item-3',
                title: 'Общий убыток',
                value: 5,
            },
            {
                id: 'Statistic-Response-Item-4',
                title: 'Прибыльные сделки ',
                value: 10,
            },
            {
                id: 'Statistic-Response-Item-5',
                title: 'Общая прибыль',
                value: 2,
            },
        ]
    }
    let mockErrorData: Service.IError = { ...defaultValues.Error }
    let isMockError: boolean = false

    setTimeout(() => {
        if (isMockError === false) {
            success({
                data: mockData,
                status: defaultValues.string,
            })
        } else {
            failure(mockErrorData)
        }
    }, isDev ? callGetStatisticTimeout : Math.random() * (500) + 500)
}

export const callGetStatisticSummaryMock = (
    success: (response: Models.IResponseData<Schemes.ICallGetStatisticSummaryResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Schemes.ICallGetStatisticSummaryResponse = {
        lossPositionsCount: 10,
        profitPositionsCount: 20,
        totalLossSum: [
            {
                currency: 'RUR',
                value: -10,
            },
            {
                currency: 'RUR',
                value: -20,
            },
            {
                currency: 'RUR',
                value: -30,
            },
        ],
        profitTotalSum: [
            {
                currency: 'RUR',
                value: 10,
            },
            {
                currency: 'RUR',
                value: 100,
            },
            {
                currency: 'RUR',
                value: 30,
            },
        ],
    }
    let mockErrorData: Service.IError = { ...defaultValues.Error }
    let isMockError: boolean = false

    setTimeout(() => {
        if (isMockError === false) {
            success({
                data: mockData,
                status: defaultValues.string,
            })
        } else {
            failure(mockErrorData)
        }
    }, isDev ? callGetStatisticTimeout : Math.random() * (500) + 500)
}

export const callGetStatisticProfitMock = (
    success: (response: Models.IResponseData<Schemes.ICallGetStatisticProfitResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Schemes.ICallGetStatisticProfitResponse = {
        data: [
            {
                currency: 'RUR',
                value: -10,
            },
            {
                currency: 'RUR',
                value: 20,
            },
            {
                currency: 'RUR',
                value: 30,
            },
        ]
    }
    let mockErrorData: Service.IError = { ...defaultValues.Error }
    let isMockError: boolean = false

    setTimeout(() => {
        if (isMockError === false) {
            success({
                data: mockData,
                status: defaultValues.string,
            })
        } else {
            failure(mockErrorData)
        }
    }, isDev ? callGetStatisticTimeout : Math.random() * (500) + 500)
}

export const callGetStatisticLongShortMock = (
    success: (response: Models.IResponseData<Schemes.ICallGetStatisticLongShortResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Schemes.ICallGetStatisticLongShortResponse = {
        longPositionsCount: 150,
        shortPositionsCount: 90,
    }
    let mockErrorData: Service.IError = { ...defaultValues.Error }
    let isMockError: boolean = false

    setTimeout(() => {
        if (isMockError === false) {
            success({
                data: mockData,
                status: defaultValues.string,
            })
        } else {
            failure(mockErrorData)
        }
    }, isDev ? callGetStatisticTimeout : Math.random() * (500) + 500)
}

export const callGetTickerMock = (
    success: (response: Models.IResponseData<Service.ITickerResponseItem[]>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.ITickerResponseItem[] = [
        {
            value: 'BABA',
        },
        {
            value: 'F',
        },
        {
            value: 'META',
        },
        {
            value: 'ONEM',
        },
        {
            value: 'ATEN',
        },
        {
            value: 'ABBV',
        },
        {
            value: 'ACN',
        },
    ]

    let mockErrorData: Service.IError = { ...defaultValues.Error }
    let isMockError: boolean = false

    setTimeout(() => {
        if (isMockError === false) {
            success({
                data: mockData,
                status: defaultValues.string,
            })
        } else {
            failure(mockErrorData)
        }
    }, isDev ? callGetStatisticTimeout : Math.random() * (500) + 500)
}
