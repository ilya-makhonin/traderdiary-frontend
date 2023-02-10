/**
 * Mock data for Bill container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

import { defaultValues } from '../common/DefaultValues'

import {
    billData,
    exchangeData,
    IPositionItem,
} from './DataMock'

import { Config } from 'trader-diary-app'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetPositionListTimeout: number = 1000
const callPostPositionCreateTimeout: number = 1000
const callGetPositionItemTimeout: number = 1000
const callPutPositionUpdateTimeout: number = 1000
const callDeletePositionDeleteTimeout: number = 1000

const callPostExchangeCreateTimeout: number = 1000
const callGetExchangeItemTimeout: number = 1000
const callPutExchangeUpdateTimeout: number = 1000
const callDeleteExchangeDeleteTimeout: number = 1000

const dataPositionItem: Service.IPositionListResponseItem = billData[0]
    ? billData[0]
    : defaultValues.PositionItem

const dataExchangeItem: Service.IExchangeResponse = exchangeData
    ? exchangeData
    : defaultValues.ExchangeItem

export const callGetPositionListMock = (
    success: (response: Models.IResponseData<Service.IPositionListResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IPositionListResponse = {
        data: billData.map((item: IPositionItem): Service.IPositionListResponseItem => ({
            id: item.id,
            date: item.date,
            ticker: item.ticker,
            currency: item.currency,
            isShort: item.isShort,
            leverage: item.leverage,
            comment: item.comment,
            commentTitle: item.commentTitle,
            inDate: item.inDate,
            outDate: item.outDate,
            result: item.result,
            percent: item.percent,
            amount: item.amount,
            inAmount: item.inAmount,
            outAmount: item.outAmount,
            inPrice: item.inPrice,
            outPrice: item.outPrice,
            inSum: item.inSum,
            outSum: item.outSum,
            fee: item.fee,
            fileInfoList: item.fileInfoList,
            exchangeList: item.exchangeList,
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
    }, isDev ? callGetPositionListTimeout : Math.random() * (500) + 500)
}

export const callPostPositionCreateMock = (
    success: (response: Models.IResponseData<Service.IPositionListResponseItem>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IPositionListResponseItem = {
        ...dataPositionItem,
        id: `${billData[0].id}-${Date.now()}`,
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
    }, isDev ? callPostPositionCreateTimeout : Math.random() * (500) + 500)
}

export const callGetPositionItemMock = (
    success: (response: Models.IResponseData<Service.IPositionListResponseItem>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IPositionListResponseItem = {
        ...dataPositionItem,
        id: `${billData[0].id}-${Date.now()}`,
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
    }, isDev ? callGetPositionItemTimeout : Math.random() * (500) + 500)
}

export const callPutPositionUpdateMock = (
    success: (response: Models.IResponseData<Service.IPositionListResponseItem>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IPositionListResponseItem = {
        ...dataPositionItem,
        id: `${billData[0].id}-${Date.now()}`,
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
    }, isDev ? callPutPositionUpdateTimeout : Math.random() * (500) + 500)
}

export const callDeletePositionDeleteMock = (
    success: (response: Models.IResponseData<Service.IPositionListResponseItem>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IPositionListResponseItem = {
        ...dataPositionItem,
        id: `${billData[0].id}-${Date.now()}`,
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
    }, isDev ? callDeletePositionDeleteTimeout : Math.random() * (500) + 500)
}

export const callPostExchangeCreateMock = (
    success: (response: Models.IResponseData<Service.IExchangeResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IExchangeResponse = {
        ...dataExchangeItem,
        id: `${exchangeData.id}-${Date.now()}`,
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
    }, isDev ? callPostExchangeCreateTimeout : Math.random() * (500) + 500)
}

export const callGetExchangeItemMock = (
    success: (response: Models.IResponseData<Service.IExchangeResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IExchangeResponse = {
        ...dataExchangeItem,
        id: `${exchangeData.id}-${Date.now()}`,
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
    }, isDev ? callGetExchangeItemTimeout : Math.random() * (500) + 500)
}

export const callPutExchangeUpdateMock = (
    success: (response: Models.IResponseData<Service.IExchangeResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IExchangeResponse = {
        ...dataExchangeItem,
        id: `${exchangeData.id}-${Date.now()}`,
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
    }, isDev ? callPutExchangeUpdateTimeout : Math.random() * (500) + 500)
}

export const callDeleteExchangeDeleteMock = (
    success: (response: Models.IResponseData<Service.IExchangeResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IExchangeResponse = {
        ...dataExchangeItem,
        id: `${exchangeData.id}-${Date.now()}`,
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
    }, isDev ? callDeleteExchangeDeleteTimeout : Math.random() * (500) + 500)
}
