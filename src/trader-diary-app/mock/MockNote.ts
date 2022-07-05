/**
 * Mock data for Note container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-models'

import { defaultValues } from '../common/DefaultValues'

import { noteData, INoteItem } from './DataMock'

import { Config } from 'trader-diary-app'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetNoteTimeout: number = 1000

export const callGetNote = (
    success: (response: Models.IResponseData<Models.INoteResponse>) => void,
    failure: (response: Models.IError) => void,
): void => {

    let mockData: Models.INoteResponse = {
        data: noteData.map((item: INoteItem): Models.INoteResponseItem => ({
            id: item.id,
            date: item.date,
            noteText: item.note,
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
    }, isDev ? callGetNoteTimeout : Math.random() * (500) + 500)
}
