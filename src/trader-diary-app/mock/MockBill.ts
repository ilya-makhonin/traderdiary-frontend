/**
 * Mock data for Bill container.
 *
 * @author Makhonin I.V.
 */

import { Models } from 'trader-diary-models'

import { defaultValues } from '../common/DefaultValues'

import { billData, IBillItem } from './DataMock'

import { Config } from 'trader-diary-app'

const isDev: boolean = Config.getIsDevelopmentMode()

const callGetBillListTimeout: number = 200

export const callGetBillList = (
    success: (response: Models.IResponseData<Models.IBillResponse>) => void,
    failure: (response: Models.IError) => void,
): void => {

    let mockData: Models.IBillResponse = {
        data: billData.map((item: IBillItem): Models.IBillResponseItem => ({
            id: item.id,
            dateBuy: item.dateBuy,
            countBuy: item.countBuy,
            costBuy: item.costBuy,
            currencySign: item.currency,
            fullCostBuy: item.fullCostBuy,
            tax: item.tax,
            dateSell: item.dateSell,
            countSell: item.countSell,
            costSell: item.costSell,
            fullCostSell: item.fullCostSell,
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
    }, isDev ? callGetBillListTimeout : Math.random() * (500) + 500)
}
