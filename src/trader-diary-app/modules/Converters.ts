/**
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Schemes } from 'trader-diary-schemes'

import { ErrorResponse } from 'trader-diary-schemes'
import { defaultValues } from '../common/DefaultValues'

export const ConverterMain = (data: any): Models.IMainResponse => {
    return defaultValues.MainResponse
}

export const ConverterNote = (data: any): Models.INoteResponse => {
    return defaultValues.NoteResponse
}

export const ConverterLibrary = (data: any): Models.ILibraryResponse => {
    return defaultValues.LibraryResponse
}

export const ConverterGoal = (data: any): Models.IGoalResponse => {
    return defaultValues.GoalResponse
}

export const ConverterWatch = (data: any): Models.IWatchResponse => {
    return defaultValues.WatchResponse
}

export const ConverterBill = (data: any): Models.IBillResponse => {
    return defaultValues.BillResponse
}

export const ConverterBillArchive = (data: any): Models.IBillArchiveResponse => {
    return defaultValues.BillArchiveResponse
}

export const ConverterStatistic = (data: Schemes.IStatisticResponse): Models.IStatisticDiagramItem[] => {
    return data.data.map((value: Schemes.IStatisticResponseItem) => {
        return {
            id: value.id,
            title: value.title,
            value: value.value,
        }
    })
}

export const ConverterError = (data: ErrorResponse.IError): Models.IError  => {
    let message: string = ''
    let type: Enums.ErrorType = 'UnknownError'

    const code: number = data.response && data.response.status ? data.response.status : 0
    const detail: string | ErrorResponse.IError422Detail[] = data.response.data.detail

    switch (code) {
        case 401:
            type = 'WrongJWTToken'
            break
        case 403:
            type = 'PermissionDenied'
            break
        case 404:
            type = 'ValuesNotFound'
            break
        case 422:
            type = 'ValidationError'
            break
        default:
            type = 'UnknownError'
            break
    }

    if (typeof detail === 'string') {
        message = detail
    } else if (Array.isArray(detail) && detail.length) {
        message = detail[0].msg
    } else {
        message = 'Unknown error! Please, contact to support.'
    }

    return {
        type: type,
        message: message,
    }
}
