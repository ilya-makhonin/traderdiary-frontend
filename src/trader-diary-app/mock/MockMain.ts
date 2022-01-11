/**
 * Mock data for Main container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-models'

import { defaultValues } from '../common/DefaultValues'

import { mainData } from './DataMock'

import { Config } from 'trader-diary-app'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetMainTimeout: number = 200

export const callGetMain = (
    success: (response: Models.IResponseData<Models.IMainResponse>) => void,
    failure: (response: Models.IError) => void,
): void => {

    let mockData: Models.IMainResponse = {
        mainGoal: mainData.goal,
        billList: mainData.billList,
        image: mainData.image,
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
    }, isDev ? callGetMainTimeout : Math.random() * (500) + 500)
}
