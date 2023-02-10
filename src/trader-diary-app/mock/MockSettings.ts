/**
 * Mock data for Settings container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

import { defaultValues } from '../common/DefaultValues'

import { Config } from 'trader-diary-app'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetSettingsTimeout: number = 200

export const callGetSettings = (
    success: (response: Models.IResponseData<any>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: null = null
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
    }, isDev ? callGetSettingsTimeout : Math.random() * (500) + 500)
}
