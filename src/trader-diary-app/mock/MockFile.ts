/**
 * Mock data for File container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

import image from './resource/image.png'

import { defaultValues } from '../common/DefaultValues'

import { fileItemData } from './DataMock'

import { Config } from 'trader-diary-app'

import { testFileLoader } from '../common/Util'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetFileTimeout: number = 1000
const callPostFileUploadTimeout: number = 1000
const callGetFileInfoTimeout: number = 1000
const callPutFileUpdateTimeout: number = 1000
const callDeleteFileDeleteTimeout: number = 1000

const dataFileItem: Service.IFileInfoResponse = fileItemData
    ? fileItemData
    : defaultValues.FileItem

export const callGetFileMock = (
    success: (response: Models.IResponseData<any>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: any = null
    let mockErrorData: Service.IError = { ...defaultValues.Error }
    let isMockError: boolean = false

    setTimeout(() => {
        if (isMockError === false) {
            testFileLoader(
                image,
                (value: File) => {
                    mockData = value

                    success({
                        data: mockData,
                        status: defaultValues.string,
                    })
                },
            )
        } else {
            failure(mockErrorData)
        }
    }, isDev ? callGetFileTimeout : Math.random() * (500) + 500)
}

export const callPostFileUploadMock = (
    success: (response: Models.IResponseData<Service.IFileInfoResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IFileInfoResponse = {
        ...dataFileItem,
        id: `${fileItemData.id}-${Date.now()}`,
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
    }, isDev ? callPostFileUploadTimeout : Math.random() * (500) + 500)
}

export const callGetFileInfoMock = (
    success: (response: Models.IResponseData<Service.IFileInfoResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IFileInfoResponse = {
        ...dataFileItem,
        id: `${fileItemData.id}-${Date.now()}`,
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
    }, isDev ? callGetFileInfoTimeout : Math.random() * (500) + 500)
}

export const callPutFileUpdateMock = (
    success: (response: Models.IResponseData<Service.IFileInfoResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IFileInfoResponse = {
        ...dataFileItem,
        id: `${fileItemData.id}-${Date.now()}`,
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
    }, isDev ? callPutFileUpdateTimeout : Math.random() * (500) + 500)
}

export const callDeleteFileDeleteMock = (
    success: (response: Models.IResponseData<Service.IFileInfoResponse>) => void,
    failure: (response: Service.IError) => void,
): void => {

    let mockData: Service.IFileInfoResponse = {
        ...dataFileItem,
        id: `${fileItemData.id}-${Date.now()}`,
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
    }, isDev ? callDeleteFileDeleteTimeout : Math.random() * (500) + 500)
}
