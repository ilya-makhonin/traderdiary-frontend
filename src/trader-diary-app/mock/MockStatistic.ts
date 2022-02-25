/**
 * Mock data for Statistic container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-models'

import { defaultValues } from '../common/DefaultValues'

import { Config } from 'trader-diary-app'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetStatisticTimeout: number = 200

export const callGetStatistic = (
    success: (response: Models.IResponseData<any>) => void,
    failure: (response: Models.IError) => void,
): void => {

    let mockData: any = {}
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
