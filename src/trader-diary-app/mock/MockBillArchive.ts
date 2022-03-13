/**
 * Mock data for BillArchive container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-models'

import { defaultValues } from '../common/DefaultValues'

import { billData, IBillItem } from './DataMock'

import { Config } from 'trader-diary-app'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetBillArchiveListTimeout: number = 200

export const callGetBillArchiveList = (
    success: (response: Models.IResponseData<Models.IBillArchiveResponse>) => void,
    failure: (response: Models.IError) => void,
): void => {

    let mockData: Models.IBillArchiveResponse = {
        data: billData.map((item: IBillItem): Models.IBillResponseItem => ({
            id: item.id,
            tiker: item.tiker,
            dateBuy: item.dateBuy,
            countBuy: item.countBuy,
            costBuy: item.costBuy,
            currency: item.currency,
            tax: item.tax,
            dateSell: item.dateSell,
            countSell: item.countSell,
            costSell: item.costSell,
            isShort: item.isShort,
            comment: item.comment,
        }))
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
    }, isDev ? callGetBillArchiveListTimeout : Math.random() * (500) + 500)
}
