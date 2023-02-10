/**
 * Mock data for BillArchive container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

import { defaultValues } from '../common/DefaultValues'

import {
    archiveItem,
    archiveList,
} from './DataMock'

import { Config } from 'trader-diary-app'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetArchiveListTimeout: number = 200

export const callGetArchiveListMock = (
    success: (response: Models.IResponseData<Service.IArchiveListResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IArchiveListResponse = {
        data: [ ...archiveList ],
        totalDataCount: 1,
        page: 1,
    }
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
    }, isDev ? callGetArchiveListTimeout : Math.random() * (500) + 500)
}

export const callPostArchiveCreateMock = (
    success: (response: Models.IResponseData<Service.IArchiveResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IArchiveResponse = { ...archiveItem }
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
    }, isDev ? callGetArchiveListTimeout : Math.random() * (500) + 500)
}

export const callGetArchiveItemMock = (
    success: (response: Models.IResponseData<Service.IArchiveResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IArchiveResponse = { ...archiveItem }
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
    }, isDev ? callGetArchiveListTimeout : Math.random() * (500) + 500)
}

export const callDeleteArchiveDeleteMock = (
    success: (response: Models.IResponseData<Service.IArchiveResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IArchiveResponse = { ...archiveItem }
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
    }, isDev ? callGetArchiveListTimeout : Math.random() * (500) + 500)
}
