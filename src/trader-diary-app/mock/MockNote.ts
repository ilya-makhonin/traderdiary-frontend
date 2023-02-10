/**
 * Mock data for Note container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

import { defaultValues } from '../common/DefaultValues'

import { noteData, INoteItem } from './DataMock'

import { Config } from 'trader-diary-app'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetNoteListTimeout: number = 1000
const callPostNoteCreateTimeout: number = 1000
const callGetNoteItemTimeout: number = 1000
const callPutNoteUpdateTimeout: number = 1000
const callDeleteNoteDeleteTimeout: number = 1000

const dataBookItem: Service.INoteListResponseItem = noteData[0]
    ? noteData[0]
    : defaultValues.NoteItem

export const callGetNoteListMock = (
    success: (response: Models.IResponseData<Service.INoteListResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.INoteListResponse = {
        data: noteData.map((item: INoteItem): Service.INoteListResponseItem => ({
            id: item.id,
            date: item.date,
            title: item.title,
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
    }, isDev ? callGetNoteListTimeout : Math.random() * (500) + 500)
}

export const callPostNoteCreateMock = (
    success: (response: Models.IResponseData<Service.INoteListResponseItem>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.INoteListResponseItem = {
        ...dataBookItem,
        id: `${dataBookItem.id}-${Date.now()}`,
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
    }, isDev ? callPostNoteCreateTimeout : Math.random() * (500) + 500)
}

export const callGetNoteItemMock = (
    success: (response: Models.IResponseData<Service.INoteListResponseItem>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.INoteListResponseItem = {
        ...dataBookItem,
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
    }, isDev ? callGetNoteItemTimeout : Math.random() * (500) + 500)
}

export const callPutNoteUpdateMock = (
    success: (response: Models.IResponseData<Service.INoteListResponseItem>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.INoteListResponseItem = {
        ...dataBookItem,
        id: `${dataBookItem.id}-${Date.now()}`,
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
    }, isDev ? callPutNoteUpdateTimeout : Math.random() * (500) + 500)
}

export const callDeleteNoteDeleteMock = (
    success: (response: Models.IResponseData<Service.INoteListResponseItem>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.INoteListResponseItem = {
        ...dataBookItem,
        id: `${dataBookItem.id}-${Date.now()}`,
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
    }, isDev ? callDeleteNoteDeleteTimeout : Math.random() * (500) + 500)
}
