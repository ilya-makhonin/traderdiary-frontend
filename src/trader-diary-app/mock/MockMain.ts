/**
 * Mock data for Main container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

import { defaultValues } from '../common/DefaultValues'

import { billListItem } from './DataMock'

import { Config } from 'trader-diary-app'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetPrimaryTargetTimeout: number = 200
const callPostPrimaryTargetCreateTimeout: number = 200
const callGetBillListTimeout: number = 200
const callPostBillCreateTimeout: number = 200
const callGetBillItemTimeout: number = 200
const callPutBillUpdateTimeout: number = 200
const callDeleteBillDeleteTimeout: number = 200

export const callGetPrimaryTargetMock = (
    success: (response: Models.IResponseData<Service.IPrimaryTargetResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IPrimaryTargetResponse = {
        id: '',
        createdAt: new Date(),
        title: 'К Марту 2024 купить дом у воды. Площадь не менее 260кв. 2 этажа, в холле “второй свет”',
        imageUrl: 'https://wallpaperaccess.com/full/1404008.jpg',
        imageId: '',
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
    }, isDev ? callGetPrimaryTargetTimeout : Math.random() * (500) + 500)
}

export const callPostPrimaryTargetCreateMock = (
    success: (response: Models.IResponseData<Service.IPrimaryTargetResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IPrimaryTargetResponse = {
        id: '',
        createdAt: new Date(),
        title: 'К Марту 2024 купить дом у воды. Площадь не менее 260кв. 2 этажа, в холле “второй свет”',
        imageUrl: 'https://wallpaperaccess.com/full/1404008.jpg',
        imageId: '',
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
    }, isDev ? callPostPrimaryTargetCreateTimeout : Math.random() * (500) + 500)
}

export const callGetBillListMock = (
    success: (response: Models.IResponseData<Service.IBillListResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IBillListResponse = {
        data: billListItem,
        page: 1,
        totalDataCount: 10,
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
    }, isDev ? callGetBillListTimeout : Math.random() * (500) + 500)
}

export const callPostBillCreateMock = (
    success: (response: Models.IResponseData<Service.IBillItemResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IBillItemResponse = {
        ...billListItem[0],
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
    }, isDev ? callPostBillCreateTimeout : Math.random() * (500) + 500)
}

export const callGetBillItemMock = (
    success: (response: Models.IResponseData<Service.IBillItemResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IBillItemResponse = {
        ...billListItem[0],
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
    }, isDev ? callGetBillItemTimeout : Math.random() * (500) + 500)
}

export const callPutBillUpdateMock = (
    success: (response: Models.IResponseData<Service.IBillItemResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IBillItemResponse = {
        ...billListItem[0],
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
    }, isDev ? callPutBillUpdateTimeout : Math.random() * (500) + 500)
}

export const callDeleteBillDeleteMock = (
    success: (response: Models.IResponseData<Service.IBillItemResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IBillItemResponse = {
        ...billListItem[0],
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
    }, isDev ? callDeleteBillDeleteTimeout : Math.random() * (500) + 500)
}
