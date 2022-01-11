/**
 * Mock data for Watch container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-models'

import { defaultValues } from '../common/DefaultValues'

import { watchData, IWatchItem } from './DataMock'

import { Config } from 'trader-diary-app'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetWatchTimeout: number = 200

export const callGetWatch = (
    success: (response: Models.IResponseData<Models.IWatchResponse>) => void,
    failure: (response: Models.IError) => void,
): void => {

    let mockData: Models.IWatchResponse = {
        data: watchData.map((item: IWatchItem): Models.IWatchResponseItem => ({
            id: item.id,
            date: item.date,
            tiker: item.tiker,
            comment: item.comment,
            fileList: item.fileList,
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
    }, isDev ? callGetWatchTimeout : Math.random() * (500) + 500)
}
