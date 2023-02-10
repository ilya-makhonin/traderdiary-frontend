/**
 * Mock data for Goal container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

import { defaultValues } from '../common/DefaultValues'

import { goalData, IGoalItem } from './DataMock'

import { Config } from 'trader-diary-app'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetGoalListTimeout: number = 1000
const callPostGoalCreateTimeout: number = 1000
const callGetGoalItemTimeout: number = 1000
const callPutGoalUpdateTimeout: number = 1000
const callDeleteGoalDeleteTimeout: number = 1000

const dataBookItem: Service.IGoalListResponseItem = goalData[0]
    ? goalData[0]
    : defaultValues.GoalItem

export const callGetGoalListMock = (
    success: (response: Models.IResponseData<Service.IGoalListResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IGoalListResponse = {
        data: goalData.map((item: IGoalItem): Service.IGoalListResponseItem => ({
            id: item.id,
            startDate: item.startDate,
            title: item.title,
            text: item.text,
            comment: item.comment,
            commentTitle: item.commentTitle,
            endDate: item.endDate,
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
    }, isDev ? callGetGoalListTimeout : Math.random() * (500) + 500)
}

export const callPostGoalCreateMock = (
    success: (response: Models.IResponseData<Service.IGoalListResponseItem>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IGoalListResponseItem = {
        ...dataBookItem,
        id: `${goalData[0].id}-${Date.now()}`,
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
    }, isDev ? callPostGoalCreateTimeout : Math.random() * (500) + 500)
}

export const callGetGoalItemMock = (
    success: (response: Models.IResponseData<Service.IGoalListResponseItem>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IGoalListResponseItem = {
        ...dataBookItem,
        id: `${goalData[0].id}-${Date.now()}`,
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
    }, isDev ? callGetGoalItemTimeout : Math.random() * (500) + 500)
}

export const callPutGoalUpdateMock = (
    success: (response: Models.IResponseData<Service.IGoalListResponseItem>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IGoalListResponseItem = {
        ...dataBookItem,
        id: `${goalData[0].id}-${Date.now()}`,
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
    }, isDev ? callPutGoalUpdateTimeout : Math.random() * (500) + 500)
}

export const callDeleteGoalDeleteMock = (
    success: (response: Models.IResponseData<Service.IGoalListResponseItem>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IGoalListResponseItem = {
        ...dataBookItem,
        id: `${goalData[0].id}-${Date.now()}`,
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
    }, isDev ? callDeleteGoalDeleteTimeout : Math.random() * (500) + 500)
}
