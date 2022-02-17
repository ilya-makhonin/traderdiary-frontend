import {
    Config,
    GlobalUtil,
} from 'trader-diary-app'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import { ConverterError } from '../modules/Converters'

const BASE_URL: string = Config.getUrl()

export const urlConfig = {
    sprinkler: {
        callGetSprinkler: <P>(token: string): Models.IUrl<P> => {
            return {
                url: `${BASE_URL}/sprinkler/`,
                header: {
                    'Authorization': 'Bearer ' + token,
                },
                /** params: {} */
            }
        },
    },
}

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
    type: Enums.RequestMethodType,                                    // Тип запроса (GET or POST)
    dataRequest: Request | null,                                      // Не подготовленные данные для запроса на сервер
    converterRequest: ((data: Request) => any) | null,                // Функция подготовки данных фронта для запроса
    converterParams: ((data: any) => any) | null,                     // Функция подготовки параметров
    urlCall: Models.IUrl<Request>,                                    // Объект с url и параметрами запроса
    converterResponse: ((data: any) => Response) | null,              // Функция обработки полученных с сервера данных
    onResponseMock: ((                                                // Mock функция для тестирования "оффлайн"
        success: (response: Models.IResponseData<Response>) => void,
        failure: (error: Models.IError) => void,
    ) => void) | null,
    onSuccess: (response: Models.IResponseData<Response>) => void,    // Callback при успешном запросе
    onError: (error: Models.IError) => void,                          // Callback при ошибке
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

    if (dataRequest && converterRequest) {
        requestData = converterRequest(dataRequest)
    }

    if (urlCall.params && converterParams) {
        params = converterParams(params)
    }

    GlobalUtil.logger.log(!isDev && isNeedLogger, '>>>>>>>>>>>>>>>>>>>>>>>>> sending request ' + urlCall.url)

    GlobalUtil.axios<Models.IResponseAxios<Response>>(urlCall.url, type, requestData, params, headers)
        .then((value: Models.IResponseAxios<Response>): void => {
            const responseData: Response = converterResponse ? converterResponse(value.data) : value.data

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

export const getAlignHorizontalByType = (align: Enums.AlignHorizontalType): string => {
    switch (align) {
        case 'Left':
            return 'left'
        case 'Center':
            return 'center'
        case 'Right':
            return 'right'
        default:
            return 'left'
    }
}

export const getWhiteSpaceByType = (type: Enums.TextWrapType): string => {
    switch (type) {
        case 'Normal':
            return 'normal'
        case 'PreWrap':
            return 'pre-wrap'
        default:
            return 'normal'
    }
}

export const getIsValueForInputLogin = (value: string): boolean => {
    return /[^\w\d-]/.test(value)
}

export const formatDataDiagram = (dataList: Models.IDiagramData[]): Models.IDiagramDataFormatted[] => {
    // TODO - Вынести в ColorsPlatform
    const colors = [
        '#36F097',
        '#3DFFDC',
        '#1ED6FF',
        '#268AFF',
        '#5A3FFF',
        '#A51EFA',
        '#10E5E6',
        '#23FF82',
        '#0F00E6',
        '#6963E6',
        '#4399FA',
        '#1DFF29',
        '#05E6BB',
        '#8782E6',
    ]

    let formattedDataList: Models.IDiagramDataFormatted[] = []

    dataList.forEach((item: Models.IDiagramData, index: number) => {
        formattedDataList.push({
            title: item.title,
            value: item.value,
            color: colors[index % colors.length]
        })
    })

    return formattedDataList.sort((a: Models.IDiagramDataFormatted, b: Models.IDiagramDataFormatted) => a.value - b.value)
}

export const getTotalValue = (dataList: Models.IDiagramData[]): number => {
    const totalValue: number = dataList.reduce((previousValue: number, currentValue: Models.IDiagramData): number => {
        return previousValue + currentValue.value
    }, 0)

    return totalValue
}

export const getAcceptTypeListByType = (acceptList?: Enums.AcceptUploaderType[]): string => {
    if (!acceptList || !acceptList.length) {
        return '.pdf,image/*'
    }

    let MimeType: string = ''
    let currentAcceptList: Enums.AcceptUploaderType[] = acceptList

    if (acceptList.includes('All')) {
        currentAcceptList = [
            'PDF',
            'Image',
            'Audio',
            'Video',
            'Word',
            'PowerPoint',
            'Excel',
            'Text',
        ]
    }

    currentAcceptList.forEach((value: Enums.AcceptUploaderType): void => {
        switch (value) {
            case 'Image':
                MimeType += 'image/*,'
                break
            case 'Audio':
                MimeType += 'audio/*,'
                break
            case 'Video':
                MimeType += 'video/*,'
                break
            case 'PDF':
                MimeType += '.pdf,'
                break
            case 'Word':
                MimeType += 'application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,'
                break
            case 'PowerPoint':
                MimeType += 'application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation,'
                break
            case 'Excel':
                MimeType += 'application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,'
                break
            case 'Text':
                MimeType += 'text/plain,'
                break
        }
    })

    return MimeType.replace(/.$/, '')
}

export const getImageSrcFromBlob = (blobData: BufferSource | Blob | string, type: string): string => {
    const blob = new Blob(
        [ blobData ],
        { type: `image/${type}`}
    )

    const urlCreator = window.URL || window.webkitURL
    const imageUrl = urlCreator.createObjectURL(blob)

    return imageUrl
}

export const getTabItemByCentFixType = (centFixType: Enums.CentFixType): Models.ITabItem<Enums.CentFixType> => {
    return {
        value: centFixType,
        title: centFixType === 'Zero'
            ? '0'
            : centFixType === 'One'
                ? '0.0'
                : '0.00',
    }
}

export const getRoundCost = (cost: number | string, costRoundType: Enums.CentFixType): number => {
    const currentNumber: number = typeof cost === 'number' ? cost : parseFloat(cost)

    if (isNaN(currentNumber)) {
        return 0
    }

    const result: string = costRoundType === 'Zero'
        ? currentNumber.toFixed(0)
        : costRoundType === 'One'
            ? currentNumber.toFixed(1)
            : currentNumber.toFixed(2)

    return parseFloat(result)
}
