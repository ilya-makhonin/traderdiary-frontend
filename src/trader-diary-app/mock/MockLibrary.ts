/**
 * Mock data for Library container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-models'

import { defaultValues } from '../common/DefaultValues'

import { libraryData, ILibraryItem } from './DataMock'

import { Config } from 'trader-diary-app'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetLibraryTimeout: number = 200

export const callGetLibrary = (
    success: (response: Models.IResponseData<Models.ILibraryResponse>) => void,
    failure: (response: Models.IError) => void,
): void => {

    let mockData: Models.ILibraryResponse = {
        data: libraryData.map((item: ILibraryItem): Models.ILibraryResponseItem => ({
            id: item.id,
            title: item.title,
            author: item.author,
            isRead: item.isRead,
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
    }, isDev ? callGetLibraryTimeout : Math.random() * (500) + 500)
}
