import {
    Config,
    GlobalUtil,
} from 'trader-diary-app'
import { Enums } from 'trader-diary-app'
import { Models } from 'trader-diary-app'
import { ConverterError } from '../modules/Converters'

const BASE_URL: string = Config.getUrl()

export const urlConfig = { /** url for app */ }

export const getUID = (): string => {
    const getPart = (): string => {
        return Math.floor((1 + Math.random()) * 0x10000)
            .toString(16)
            .substring(1)
    }

    return `${getPart()}${getPart()}-${getPart()}-${getPart()}-${getPart()}-${getPart()}${getPart()}${getPart()}`
}

export const getHeaders = (header: object): any => {
    const uid: string = getUID()

    let baseHeader: any = {
        'Content-Type': 'application/json',
        'RqUID': uid,
        'credentials': 'same-origin',
    }

    return {
        ...baseHeader,
        ...header,
    }
}

export const call = <Request, Response>(
    type: Enums.RequestMethodType,                              // Тип запроса (GET or POST)
    dataRequest: Request | null,                                      // Не подготовленные данные для запроса на сервер
    converterRequest: (data: Request) => any,                         // Функция подготовки данных фронта для запроса
    urlCall: Models.IUrl<Request>,                                    // Объект с url и параметрами запроса
    converterResponse: (data: any) => Response,                        // Функция обработки полученных с сервера данных
    onResponseMock: ((                                          // Mock функция для тестирования "оффлайн"
        success: (response: Models.IResponseData<Response>) => void,
        failure: (error: Models.IError) => void,
    ) => void) | null,
    onSuccess: (response: Models.IResponseData<Response>) => void,     // Callback при успешном запросе
    onError: (error: Models.IError) => void,                    // Callback при ошибке
): void => {
    if (onResponseMock) {
        onResponseMock(onSuccess, onError)
        return
    }

    const isDev: boolean = Config.getIsDevelopmentMode()
    const isNeedLogger: boolean = false

    let requestData: any = null
    let params: any = urlCall.params

    const headers: any = getHeaders(urlCall.header)

    if (dataRequest) {
        requestData = converterRequest(dataRequest)
    } else if (urlCall.params) {
        params = converterRequest(params)
    }

    GlobalUtil.logger.log(!isDev && isNeedLogger, '>>>>>>>>>>>>>>>>>>>>>>>>> sending request ' + urlCall.url)

    GlobalUtil.axios<Models.IResponseAxios<Response>>(urlCall.url, type, requestData, params, headers)
        .then((value: Models.IResponseAxios<Response>): void => {
            const responseData: Response = converterResponse(value.data)

            const response: Models.IResponseData<Response> = {
                data: responseData,
                status: value.status ? value.status.toString() : 'Error status!',
                headers: value.headers,
            }

            GlobalUtil.logger.log(!isDev && isNeedLogger, '<<<<<<<<<<<<<<<<<<<<<<<<<<< getting response success ' + urlCall.url, value)

            onSuccess(response)
        })
        .catch((reason: any): void => {
            GlobalUtil.logger.log(!isDev && isNeedLogger, '<<<<<<<<<<<<<<<<<<<<<<<<<<< getting response error ' + urlCall.url, reason)
            GlobalUtil.logger.log(!isDev && isNeedLogger, 'message' + urlCall.url, reason.message)
            GlobalUtil.logger.log(!isDev && isNeedLogger, 'response' + urlCall.url, reason.response)

            onError(ConverterError(reason))
        })
}

export const getError = (error: any): Models.IError => {
    const type: any = ''

    return {
        type: type,
        message: error.message ? error.message : 'Unknown error!',
        code:  error.response && error.response.status ? error.response.status : 0,
    }
}
