/**
 * Mock data for Authorized container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-models'

import { defaultValues } from '../common/DefaultValues'

import { Config } from 'trader-diary-app'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetSprinklerTimeout: number = 200

export const callGetSprinkler = (
    success: (response: Models.IResponseData<Models.ISprinklerResponse[]>) => void,
    failure: (response: Models.IError) => void,
): void => {

    let mockData: Models.ISprinklerResponse[] = []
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
    }, isDev ? callGetSprinklerTimeout : Math.random() * (500) + 500)
}
