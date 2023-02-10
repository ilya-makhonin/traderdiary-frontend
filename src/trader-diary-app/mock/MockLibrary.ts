/**
 * Mock data for Library container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

import { defaultValues } from '../common/DefaultValues'

import { libraryData, ILibraryItem } from './DataMock'

import { Config } from 'trader-diary-app'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetLibraryListTimeout: number = 200
const callPostBookCreateTimeout: number = 200
const callGetBookItemTimeout: number = 200
const callPutBookUpdateTimeout: number = 200
const callDeleteBookDeleteTimeout: number = 200
const callPutBookMarkReadTimeout: number = 200

const dataBookItem: Service.ILibraryListResponseItem = libraryData[0]
    ? libraryData[0]
    : defaultValues.BookItem

export const callGetLibraryListMock = (
    success: (response: Models.IResponseData<Service.ILibraryListResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.ILibraryListResponse = {
        data: libraryData.map((item: ILibraryItem): Service.ILibraryListResponseItem => ({
            id: item.id,
            title: item.title,
            author: item.author,
            isRead: item.isRead,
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
    }, isDev ? callGetLibraryListTimeout : Math.random() * (500) + 500)
}

export const callPostBookCreateMock = (
    success: (response: Models.IResponseData<Service.ILibraryListResponseItem>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.ILibraryListResponseItem = {
        ...dataBookItem,
        id: `${dataBookItem}-${Date.now()}`,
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
    }, isDev ? callPostBookCreateTimeout : Math.random() * (500) + 500)
}

export const callGetBookItemMock = (
    success: (response: Models.IResponseData<Service.ILibraryListResponseItem>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.ILibraryListResponseItem = {
        ...dataBookItem,
        id: `${dataBookItem}-${Date.now()}`,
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
    }, isDev ? callGetBookItemTimeout : Math.random() * (500) + 500)
}

export const callPutBookUpdateMock = (
    success: (response: Models.IResponseData<Service.ILibraryListResponseItem>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.ILibraryListResponseItem = {
        ...dataBookItem,
        id: `${dataBookItem}-${Date.now()}`,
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
    }, isDev ? callPutBookUpdateTimeout : Math.random() * (500) + 500)
}

export const callDeleteBookDeleteMock = (
    success: (response: Models.IResponseData<Service.ILibraryListResponseItem>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.ILibraryListResponseItem = {
        ...dataBookItem,
        id: `${dataBookItem}-${Date.now()}`,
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
    }, isDev ? callDeleteBookDeleteTimeout : Math.random() * (500) + 500)
}

export const callPutBookMarkReadMock = (
    success: (response: Models.IResponseData<Service.IDetail>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IDetail = {
        ...defaultValues.BookDetail,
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
    }, isDev ? callPutBookMarkReadTimeout : Math.random() * (500) + 500)
}
