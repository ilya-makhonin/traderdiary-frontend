/**
 * Mock data for Main container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-models'

import { defaultValues } from '../models/Models'

import { Config } from 'trader-diary-app'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetSprinklerTimeout: number = 200

export const callGetMain = (
    success: (response: Models.IResponseData<Models.IMainResponse>) => void,
    failure: (response: Models.IError) => void,
): void => {

    let mockData: Models.IMainResponse = {
        mainGoal: 'К Марту 2024 купить дом у воды. Площадь не менее 260кв. 2 этажа, в холле “второй свет”',
        billList: [
            {
                title: 'Основной',
                path: 'bill/1',
            },
            {
                title: 'ИИС',
                path: 'bill/2',
            },
            {
                title: 'LI Auto',
                path: 'bill/3',
            },
            {
                title: 'Резервный',
                path: 'bill/4',
            },
            {
                title: 'EUR',
                path: 'bill/5',
            },
        ],
        image: require('./resource/image.png').default,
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
    }, isDev ? callGetSprinklerTimeout : Math.random() * (500) + 500)
}
