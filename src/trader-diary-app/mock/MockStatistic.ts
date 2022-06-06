/**
 * Mock data for Statistic container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-models'
import { Schemes } from 'trader-diary-schemes'

import { defaultValues } from '../common/DefaultValues'

import { Config } from 'trader-diary-app'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetStatisticTimeout: number = 200

export const callGetStatistic = (
    success: (response: Models.IResponseData<Schemes.IStatisticResponse>) => void,
    failure: (response: Models.IError) => void,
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
    let mockErrorData: Models.IError = { ...defaultValues.Error }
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
