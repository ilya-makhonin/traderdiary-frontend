/**
 * Mock data for Authorized container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-app'

import { defaultValues } from '../models/Models'

import { Config } from 'trader-diary-app'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetSprinklerTimeout: number = 200

export const callGetSprinkler = (
    success: (response: Models.IResponseData<Models.ISprinklerResponse[]>) => void,
    failure: (response: Models.IError) => void,
): void => {

    let mockData: Models.ISprinklerResponse[] = [
        {
            id: '1',
            machineUuid: 'ada9442f-8307-4b83-bf52-c60bd7c954b5',
            status: 'Status 1',
            startAngle: 0,
            currentAngle: 10,
            prohibitedAngleFrom: 100,
            prohibitedAngleTo: 200,
            machineLength: 100,
            latitude: 0,
            longitude: 0,
        },
        {
            id: '2',
            machineUuid: 'ada9442f-8307-4b83-bf52-c60bd7c954b6',
            status: 'Status 2',
            startAngle: 0,
            currentAngle: 10,
            prohibitedAngleFrom: 150,
            prohibitedAngleTo: 300,
            machineLength: 100,
            latitude: 0,
            longitude: 0,
        },
        {
            id: '3',
            machineUuid: 'ada9442f-8307-4b83-bf52-c60bd7c954b7',
            status: 'Status 3',
            startAngle: 0,
            currentAngle: 10,
            prohibitedAngleFrom: 200,
            prohibitedAngleTo: 250,
            machineLength: 100,
            latitude: 0,
            longitude: 0,
        },
    ]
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

export const callGetMashineInfoList = (
    success: (response: Models.IResponseData<Models.IMachineInfoResponse>) => void,
    failure: (response: Models.IError) => void,
): void => {

    let mockData: Models.IMachineInfoResponse = {
            angle: Math.round(Math.random() * 360),
            northAngle: Math.round(Math.random() * 360),
            northShift: Math.round(Math.random() * 10),
            machineLength: 400,
            tasks: [],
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