/**
 * Mock data for Watch container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

import { defaultValues } from '../common/DefaultValues'

import { watchData, IWatchItem } from './DataMock'

import { Config } from 'trader-diary-app'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetWatchListTimeout: number = 1000
const callPostWatchCreateTimeout: number = 1000
const callGetWatchItemTimeout: number = 1000
const callPutWatchUpdateTimeout: number = 1000
const callDeleteWatchDeleteTimeout: number = 1000

const dataBookItem: Service.IWatchListResponseItem = watchData[0]
    ? watchData[0]
    : defaultValues.WatchItem

export const callGetWatchListMock = (
    success: (response: Models.IResponseData<Service.IWatchListResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IWatchListResponse = {
        data: watchData.map((item: IWatchItem): Service.IWatchListResponseItem => ({
            id: item.id,
            date: item.date,
            tiker: item.tiker,
            commentTitle: item.commentTitle,
            comment: item.comment,
            fileList: item.fileList,
        })),
        page: 1,
        totalDataCount: 100,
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
    }, isDev ? callGetWatchListTimeout : Math.random() * (500) + 500)
}

export const callPostWatchCreateMock = (
    success: (response: Models.IResponseData<Service.IWatchListResponseItem>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IWatchListResponseItem = {
        ...dataBookItem,
        id: `${watchData[0].id}-${Date.now()}`,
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
    }, isDev ? callPostWatchCreateTimeout : Math.random() * (500) + 500)
}

export const callGetWatchItemMock = (
    success: (response: Models.IResponseData<Service.IWatchListResponseItem>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IWatchListResponseItem = {
        ...dataBookItem,
        id: `${watchData[0].id}-${Date.now()}`,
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
    }, isDev ? callGetWatchItemTimeout : Math.random() * (500) + 500)
}

export const callPutWatchUpdateMock = (
    success: (response: Models.IResponseData<Service.IWatchListResponseItem>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IWatchListResponseItem = {
        ...dataBookItem,
        id: `${watchData[0].id}-${Date.now()}`,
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
    }, isDev ? callPutWatchUpdateTimeout : Math.random() * (500) + 500)
}

export const callDeleteWatchDeleteMock = (
    success: (response: Models.IResponseData<Service.IWatchListResponseItem>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IWatchListResponseItem = {
        ...dataBookItem,
        id: `${watchData[0].id}-${Date.now()}`,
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
    }, isDev ? callDeleteWatchDeleteTimeout : Math.random() * (500) + 500)
}
