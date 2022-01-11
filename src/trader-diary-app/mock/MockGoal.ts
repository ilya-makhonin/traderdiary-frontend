/**
 * Mock data for Goal container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-models'

import { defaultValues } from '../common/DefaultValues'

import { goalData, IGoalItem } from './DataMock'

import { Config } from 'trader-diary-app'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetGoalTimeout: number = 200

export const callGetGoal = (
    success: (response: Models.IResponseData<Models.IGoalResponse>) => void,
    failure: (response: Models.IError) => void,
): void => {

    let mockData: Models.IGoalResponse = {
        data: goalData.map((item: IGoalItem): Models.IGoalResponseItem => ({
            id: item.id,
            date: item.date,
            goalText: item.goal,
            comment: item.comment,
            finishDate: item.finishDate,
            otherComment: item.other,
        }))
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
    }, isDev ? callGetGoalTimeout : Math.random() * (500) + 500)
}
