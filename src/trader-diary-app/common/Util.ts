import {
    ColorsPlatform,
    Config,
    GlobalUtil,
} from 'trader-diary-app'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'
import { State } from 'trader-diary-app'
import { Schemes } from 'trader-diary-schemes'

import { ConverterError } from '../modules/Converters'

export const urlConfig = {
    book: {
        callGetBookList: <P>(params?: P): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: 'books',
                header: {},
                params: params,
            }
        },
        callPostBook: <P>(): Models.IUrl<P> => {
            return {
                type: 'POST',
                url: 'books',
                header: {},
                /** params: {} */
            }
        },
        callGetBook: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: `books/${id}`,
                header: {},
                /** params: {} */
            }
        },
        callPutBook: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'PUT',
                url: `books/${id}`,
                header: {},
                /** params: {} */
            }
        },
        callDeleteBook: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'DELETE',
                url: `books/${id}`,
                header: {},
                /** params: {} */
            }
        },
        callPutBookRead: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'PUT',
                url: `books/${id}/mark-read`,
                header: {},
                /** params: {} */
            }
        },
    },
    observation: {
        callGetObservationList: <P>(params?: P): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: 'observations',
                header: {},
                params: params,
            }
        },
        callPostObservation: <P>(): Models.IUrl<P> => {
            return {
                type: 'POST',
                url: 'observations',
                header: {},
                /** params: {} */
            }
        },
        callGetObservation: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: `observations/${id}`,
                header: {},
                /** params: {} */
            }
        },
        callPutObservation: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'PUT',
                url: `observations/${id}`,
                header: {},
                /** params: {} */
            }
        },
        callDeleteObservation: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'DELETE',
                url: `observations/${id}`,
                header: {},
                /** params: {} */
            }
        },
    },
    note: {
        callGetNoteList: <P>(params?: P): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: 'notes',
                header: {},
                params: params,
            }
        },
        callPostNote: <P>(): Models.IUrl<P> => {
            return {
                type: 'POST',
                url: 'notes',
                header: {},
                /** params: {} */
            }
        },
        callGetNote: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: `notes/${id}`,
                header: {},
                /** params: {} */
            }
        },
        callPutNote: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'PUT',
                url: `notes/${id}`,
                header: {},
                /** params: {} */
            }
        },
        callDeleteNote: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'DELETE',
                url: `notes/${id}`,
                header: {},
                /** params: {} */
            }
        },
    },
    file: {
        callGetFile: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: `files/${id}`,
                header: {},
                /** params: {} */
            }
        },
        callPutFile: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'PUT',
                url: `files/${id}`,
                header: {},
                /** params: {} */
            }
        },
        callDeleteFile: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'DELETE',
                url: `files/${id}`,
                header: {},
                /** params: {} */
            }
        },
        callGetFileInfo: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: `files/${id}/info`,
                header: {},
                /** params: {} */
            }
        },
        callPostFile: <P>(): Models.IUrl<P> => {
            return {
                type: 'POST',
                url: 'files/upload',
                header: {
                    'Content-Type': 'multipart/form-data',
                },
                /** params: {} */
            }
        },
    },
    target: {
        callGetTargetList: <P>(params?: P): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: 'targets',
                header: {},
                params: params,
            }
        },
        callPostTarget: <P>(): Models.IUrl<P> => {
            return {
                type: 'POST',
                url: 'targets',
                header: {},
                /** params: {} */
            }
        },
        callGetTargetPrimary: <P>(): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: 'targets/primary',
                header: {},
                /** params: {} */
            }
        },
        callGetTarget: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: `targets/${id}`,
                header: {},
                /** params: {} */
            }
        },
        callPutTarget: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'PUT',
                url: `targets/${id}`,
                header: {},
                /** params: {} */
            }
        },
        callDeleteTarget: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'DELETE',
                url: `targets/${id}`,
                header: {},
                /** params: {} */
            }
        },
    },
    primaryTarget: {
        callGetTargetPrimary: <P>(): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: 'primary-target',
                header: {},
                /** params: {} */
            }
        },
        callPostTargetPrimary: <P>(): Models.IUrl<P> => {
            return {
                type: 'POST',
                url: 'primary-target',
                header: {},
                /** params: {} */
            }
        },
    },
    ticker: {
        callGetTickerList: <P>(params?: P): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: 'stocks/tickers',
                header: {},
                params: params,
            }
        },
    },
    accounts: {
        callGetAccountList: <P>(): Models.IUrl<Schemes.ICallGetAccountListParams> => {
            return {
                type: 'GET',
                url: 'stocks/accounts',
                header: {},
                params: {
                    page: 1,
                },
            }
        },
        callPostAccount: <P>(): Models.IUrl<P> => {
            return {
                type: 'POST',
                url: 'stocks/accounts',
                header: {},
                /** params: {} */
            }
        },
        callGetAccount: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: `stocks/accounts/${id}`,
                header: {},
                /** params: {} */
            }
        },
        callPutAccount: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'PUT',
                url: `stocks/accounts/${id}`,
                header: {},
                /** params: {} */
            }
        },
        callDeleteAccount: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'DELETE',
                url: `stocks/accounts/${id}`,
                header: {},
                /** params: {} */
            }
        },
    },
    position: {
        callGetPositionList: <P>(accountId: string, params?: P): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: `stocks/accounts/${accountId}/positions`,
                header: {},
                params: params,
            }
        },
        callPostPosition: <P>(accountId: string): Models.IUrl<P> => {
            return {
                type: 'POST',
                url: `stocks/accounts/${accountId}/positions`,
                header: {},
                /** params: {} */
            }
        },
        callGetPosition: <P>(accountId: string, id: string): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: `stocks/accounts/${accountId}/positions/${id}`,
                header: {},
                /** params: {} */
            }
        },
        callPutPosition: <P>(accountId: string, id: string): Models.IUrl<P> => {
            return {
                type: 'PUT',
                url: `stocks/accounts/${accountId}/positions/${id}`,
                header: {},
                /** params: {} */
            }
        },
        callDeletePosition: <P>(accountId: string, id: string): Models.IUrl<P> => {
            return {
                type: 'DELETE',
                url: `stocks/accounts/${accountId}/positions/${id}`,
                header: {},
                /** params: {} */
            }
        },
    },
    archive: {
        callGetArchiveList: <P>(params?: P): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: 'stocks/accounts/positions/archives',
                header: {},
                params: params,
            }
        },
        callGetArchive: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: `stocks/accounts/positions/archives/${id}`,
                header: {},
                /** params: {} */
            }
        },
        callDeleteArchive: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'DELETE',
                url: `stocks/accounts/positions/archives/${id}`,
                header: {},
                /** params: {} */
            }
        },
        callPostArchive: <P>(id: string): Models.IUrl<P> => {
            return {
                type: 'POST',
                url: `stocks/accounts/${id}/positions/archives`,
                header: {},
                /** params: {} */
            }
        },
    },
    exchange: {
        callGetExchange: <P>(accountId: string, positionId: string, id: string): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: `stocks/accounts/${accountId}/positions/${positionId}/exchanges/${id}`,
                header: {},
                /** params: {} */
            }
        },
        callPutExchange: <P>(accountId: string, positionId: string, id: string): Models.IUrl<P> => {
            return {
                type: 'PUT',
                url: `stocks/accounts/${accountId}/positions/${positionId}/exchanges/${id}`,
                header: {},
                /** params: {} */
            }
        },
        callDeleteExchange: <P>(accountId: string, positionId: string, id: string): Models.IUrl<P> => {
            return {
                type: 'DELETE',
                url: `stocks/accounts/${accountId}/positions/${positionId}/exchanges/${id}`,
                header: {},
                /** params: {} */
            }
        },
        callPostExchange: <P>(accountId: string, positionId: string): Models.IUrl<P> => {
            return {
                type: 'POST',
                url: `stocks/accounts/${accountId}/positions/${positionId}/exchanges`,
                header: {},
                /** params: {} */
            }
        },
    },
    statistics: {
        callGetStaticticSummary: <P>(params?: P): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: `stocks/statistics/summary`,
                header: {},
                params: params,
            }
        },
        callGetStaticticProfit: <P>(params?: P): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: `stocks/statistics/profit`,
                header: {},
                params: params,
            }
        },
        callGetStaticticLongShort: <P>(params?: P): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: `stocks/statistics/long-short`,
                header: {},
                params: params,
            }
        },
    },

    sprinkler: {
        callGetSprinkler: <P>(): Models.IUrl<P> => {
            return {
                type: 'GET',
                url: ``,
                header: {},
                /** params: {} */
            }
        },
    },
}

export const noDataError: Service.IError = {
    type: 'EmptyData',
    message: 'Ошибка получения данных',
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
    // const uid: string = getUID()

    let baseHeader: any = {
        'Content-Type': 'application/json',
        // 'RqUID': uid,
        'credentials': 'same-origin',
    }

    return {
        ...baseHeader,
        ...header,
    }
}

interface ICallOption<DataRequest, Request, DataResponse, Response, DataParams, Params> {
    dataRequest?: DataRequest,                                              // Не подготовленные данные для запроса на сервер
    converterRequest?: (data: DataRequest) => Request,                      // Функция подготовки данных фронта для запроса
    converterParams?: (data: DataParams) => Params | null,                         // Функция подготовки параметров
    urlCall: Models.IUrl<DataParams>,                                       // Объект с url и параметрами запроса
    converterResponse?: (data: DataResponse) => Response | null,            // Функция обработки полученных с сервера данных
    onResponseMock?: (                                                      // Mock функция для тестирования "оффлайн"
        success: (response: Models.IResponseData<Response>) => void,
        failure: (error: Service.IError) => void,
    ) => void,
    onSuccess: (response: Models.IResponseData<Response>) => void,   // Callback при успешном запросе
    onError: (error: Service.IError) => void,
    isMockEnabled?: boolean,
    isNeedLogger?: boolean,
}

export const call = <
    DataRequest = any,
    Request = any,
    DataResponse = any,
    Response = any,
    DataParams = any,
    Params = any,
>({
    dataRequest,
    converterRequest,
    converterParams,
    urlCall,
    converterResponse,
    onResponseMock,
    onSuccess,
    onError,
    isMockEnabled,
    isNeedLogger,
}: ICallOption<DataRequest, Request, DataResponse, Response, DataParams, Params>): void => {
    if (onResponseMock && isMockEnabled) {
        onResponseMock(onSuccess, onError)
        return
    }

    const isDev: boolean = Config.getIsDevelopmentMode()

    let requestData: Request | undefined
    let params: Params | undefined | null

    const headers: any = getHeaders(urlCall.header)

    if (dataRequest && converterRequest) {
        requestData = converterRequest(dataRequest)
    }

    if (urlCall.params && converterParams) {
        params = converterParams(urlCall.params)
    }

    GlobalUtil.logger.log(!isDev && !!isNeedLogger, '>>>>>>>>>>>>>>>>>>>>>>>>> sending request ' + urlCall.url)

    GlobalUtil.axios<Models.IResponseAxios<DataResponse>>(urlCall.url, urlCall.type, requestData, params, headers)
        .then((value: Models.IResponseAxios<DataResponse>): void => {
            const responseData: Response | null = converterResponse ? converterResponse(value.data) : null

            const response: Models.IResponseData<Response> = {
                data: responseData,
                status: value.status ? value.status.toString() : 'Error status!',
                header: value.headers,
                request: value.request,
            }

            GlobalUtil.logger.log(!isDev && !!isNeedLogger, '<<<<<<<<<<<<<<<<<<<<<<<<<<< getting response success ' + urlCall.url, value)

            onSuccess(response)
        })
        .catch((reason: any): void => {
            GlobalUtil.logger.log(!isDev && !!isNeedLogger, '<<<<<<<<<<<<<<<<<<<<<<<<<<< getting response error ' + urlCall.url, reason)
            GlobalUtil.logger.log(!isDev && !!isNeedLogger, 'message' + urlCall.url, reason.message)
            GlobalUtil.logger.log(!isDev && !!isNeedLogger, 'response' + urlCall.url, reason.response)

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
    const colors: string[] = ColorsPlatform.getDiagramColorList()

    let formattedDataList: Models.IDiagramDataFormatted[] = []

    dataList.forEach((item: Models.IDiagramData, index: number) => {
        formattedDataList.push({
            title: item.title,
            value: item.value,
            color: item.color
                ? item.color
                : colors[index % colors.length]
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
        currentAcceptList = [ 'All' ]
    }

    currentAcceptList.forEach((value: Enums.AcceptUploaderType): void => {
        switch (value) {
            case 'All':
                MimeType = 'text/*, image/*, audio/*, video/*, application/*,'
                break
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
                MimeType += 'application/pdf,'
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
                MimeType += 'text/*,'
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

export const testFileLoader = (
    url: string,
    success: (value: File) => void,
): void => {
    fetch(url)
        .then((response) => {
            response.blob()
                .then((blob: Blob) => {
                    const urlSplit: string[] = url.split('/')
                    success(
                        new File(
                            [blob],
                            `${Math.random().toFixed(3)}` + urlSplit[urlSplit.length - 1],
                        )
                    )
                })
    })
}

export const downloadFile = (file: File): void => {
    const link = document.createElement('a')

    link.style.display = 'none'
    link.href = URL.createObjectURL(file)
    link.download = file.name

    document.body.appendChild(link)
    link.click()

    setTimeout(() => {
        URL.revokeObjectURL(link.href)
        link.remove()
        // link.parentNode.removeChild(link);
    }, 0)
}

export const downloadFileByLink = (url: string): void => {
    const link = document.createElement('a')

    link.style.display = 'none'
    link.href = url

    document.body.appendChild(link)
    link.click()

    setTimeout(() => {
        URL.revokeObjectURL(link.href)
        link.remove()
        // link.parentNode.removeChild(link);
    }, 0)
}

export const getStatisticMenu = (): Models.IStatisticMenuItem[] => {
    return [
        {
            title: 'Главные показатели',
            value: 'Main',
        },
        {
            title: 'Пополнение/Снятие',
            value: 'Money',
        },
        {
            title: 'Оборот',
            value: 'Volume',
        },
        {
            title: 'Статистика по акции',
            value: 'Stock',
        },
        {
            title: 'Лонг/Шорт',
            value: 'Long',
        },
        {
            title: 'Дополнительные расходы',
            value: 'Other',
        },
    ]
}

export const concateWatchTotalData = (state: State.IWatchState, newData: Service.IWatchListResponse | null): Models.IWatchTotalData | null => {
    if (!state.watchTotalData && !newData) {
        return null
    }

    if (!newData) {
        return state.watchTotalData
            ? { ...state.watchTotalData }
            : null
    }

    const concate: Models.IWatchTotalDataItem[] = state.watchTotalData
        ? [
            ...state.watchTotalData.data,
            ...newData.data.map((value: Service.IWatchListResponseItem) => ({
                id: value.id,
                date: value.date,
                tiker: value.tiker,
                commentTitle: value.commentTitle,
                comment: value.comment,
                fileInfoList: value.fileList,
            }))
        ]
        : [
            ...newData.data.map((value: Service.IWatchListResponseItem) => ({
                id: value.id,
                date: value.date,
                tiker: value.tiker,
                commentTitle: value.commentTitle,
                comment: value.comment,
                fileInfoList: value.fileList,
            }))
        ]

    const result: Models.IWatchTotalData = {
        data: concate,
        page: newData.page,
        totalDataCount: newData.totalDataCount,
    }

    return result
}

export const createWatchTotalData = (state: State.IWatchState, newData: Service.IWatchListResponseItem | null): Models.IWatchTotalData | null => {
    if (!state.watchTotalData && !newData) {
        return null
    }

    if (!newData) {
        return state.watchTotalData
            ? { ...state.watchTotalData }
            : null
    }

    const newItem: Models.IWatchTotalDataItem = {
        id: newData.id,
        date: newData.date,
        tiker: newData.tiker,
        commentTitle: newData.commentTitle,
        comment: newData.comment,
        fileInfoList: newData.fileList,
    }

    const result: Models.IWatchTotalData = state.watchTotalData
        ? {
            ...state.watchTotalData,
            data: [
                { ...newItem },
                ...state.watchTotalData.data,
            ],
        }
        : {
            data: [
                { ...newItem },
            ],
            page: 1,
            totalDataCount: 1,
        }

    return result
}

export const updateWatchTotalData = (state: State.IWatchState, newData: Service.IWatchListResponseItem | null): Models.IWatchTotalData | null => {
    if (!state.watchTotalData && !newData) {
        return null
    }

    if (!state.watchTotalData) {
        return null
    }

    if (!newData) {
        return state.watchTotalData
    }

    return {
        data: state.watchTotalData.data.map((value: Models.IWatchTotalDataItem) => {
            if (value.id === newData.id) {
                return {
                    id: value.id,
                    date: newData.date,
                    tiker: newData.tiker,
                    commentTitle: newData.commentTitle,
                    comment: newData.comment,
                    fileInfoList: newData.fileList,
                }
            }

            return value
        }),
        page: state.watchTotalData.page,
        totalDataCount: state.watchTotalData.totalDataCount,
    }
}

export const deleteWatchTotalData = (state: State.IWatchState, newData: Service.IWatchListResponseItem | null): Models.IWatchTotalData | null => {
    if (!state.watchTotalData && !newData) {
        return null
    }

    if (!state.watchTotalData) {
        return null
    }

    if (!newData) {
        return state.watchTotalData
    }

    return {
        data: [...state.watchTotalData.data.filter((value: Models.IWatchTotalDataItem) => {
            return value.id !== newData.id
        })],
        page: state.watchTotalData.page,
        totalDataCount: state.watchTotalData.totalDataCount,
    }
}

export const concateNoteTotalData = (state: State.INoteState, newData: Service.INoteListResponse | null): Models.INoteTotalData | null => {
    if (!state.noteTotalData && !newData) {
        return null
    }

    if (!newData) {
        return state.noteTotalData
            ? { ...state.noteTotalData }
            : null
    }

    const concate: Models.INoteTotalDataItem[] = state.noteTotalData
        ? [
            ...state.noteTotalData.data,
            ...newData.data.map((value: Service.INoteListResponseItem) => ({
                id: value.id,
                date: value.date,
                title: value.title,
                comment: value.comment,
                fileInfoList: value.fileList,
            }))
        ]
        : [
            ...newData.data.map((value: Service.INoteListResponseItem) => ({
                id: value.id,
                date: value.date,
                title: value.title,
                comment: value.comment,
                fileInfoList: value.fileList,
            }))
        ]

    const result: Models.INoteTotalData = {
        data: concate,
        page: newData.page,
        totalDataCount: newData.totalDataCount,
    }

    return result
}

export const createNoteTotalData = (state: State.INoteState, newData: Service.INoteListResponseItem | null): Models.INoteTotalData | null => {
    if (!state.noteTotalData && !newData) {
        return null
    }

    if (!newData) {
        return state.noteTotalData
            ? { ...state.noteTotalData }
            : null
    }

    const newItem: Models.INoteTotalDataItem = {
        id: newData.id,
        date: newData.date,
        title: newData.title,
        comment: newData.comment,
        fileInfoList: newData.fileList,
    }

    const result: Models.INoteTotalData = state.noteTotalData
        ? {
            ...state.noteTotalData,
            data: [
                { ...newItem },
                ...state.noteTotalData.data,
            ],
        }
        : {
            data: [
                { ...newItem },
            ],
            page: 1,
            totalDataCount: 1,
        }

    return result
}

export const updateNoteTotalData = (state: State.INoteState, newData: Service.INoteListResponseItem | null): Models.INoteTotalData | null => {
    if (!state.noteTotalData && !newData) {
        return null
    }

    if (!state.noteTotalData) {
        return null
    }

    if (!newData) {
        return state.noteTotalData
    }

    return {
        data: state.noteTotalData.data.map((value: Models.INoteTotalDataItem) => {
            if (value.id === newData.id) {
                return {
                    id: value.id,
                    date: newData.date,
                    title: newData.title,
                    comment: newData.comment,
                    fileInfoList: newData.fileList,
                }
            }

            return value
        }),
        page: state.noteTotalData.page,
        totalDataCount: state.noteTotalData.totalDataCount,
    }
}

export const deleteNoteTotalData = (state: State.INoteState, newData: Service.INoteListResponseItem | null): Models.INoteTotalData | null => {
    if (!state.noteTotalData && !newData) {
        return null
    }

    if (!state.noteTotalData) {
        return null
    }

    if (!newData) {
        return state.noteTotalData
    }

    return {
        data: [...state.noteTotalData.data.filter((value: Models.INoteTotalDataItem) => {
            return value.id !== newData.id
        })],
        page: state.noteTotalData.page,
        totalDataCount: state.noteTotalData.totalDataCount,
    }
}

export const concateLibraryTotalData = (state: State.ILibraryState, newData: Service.ILibraryListResponse | null): Models.ILibraryTotalData | null => {
    if (!state.libraryTotalData && !newData) {
        return null
    }

    if (!newData) {
        return state.libraryTotalData
            ? { ...state.libraryTotalData }
            : null
    }

    const concate: Models.ILibraryTotalDataItem[] = state.libraryTotalData
        ? [
            ...state.libraryTotalData.data,
            ...newData.data.map((value: Service.ILibraryListResponseItem) => ({
                id: value.id,
                title: value.title,
                author: value.author,
                isRead: value.isRead,
            }))
        ]
        : [
            ...newData.data.map((value: Service.ILibraryListResponseItem) => ({
                id: value.id,
                title: value.title,
                author: value.author,
                isRead: value.isRead,
            }))
        ]

    const result: Models.ILibraryTotalData = {
        data: concate,
        page: newData.page,
        totalDataCount: newData.totalDataCount,
    }

    return result
}

export const createLibraryTotalData = (state: State.ILibraryState, newData: Service.ILibraryListResponseItem | null): Models.ILibraryTotalData | null => {
    if (!state.libraryTotalData && !newData) {
        return null
    }

    if (!newData) {
        return state.libraryTotalData
            ? { ...state.libraryTotalData }
            : null
    }

    const newItem: Models.ILibraryTotalDataItem = {
        id: newData.id,
        title: newData.title,
        author: newData.author,
        isRead: newData.isRead,
    }

    const result: Models.ILibraryTotalData = state.libraryTotalData
        ? {
            ...state.libraryTotalData,
            data: [
                { ...newItem },
                ...state.libraryTotalData.data,
            ],
        }
        : {
            data: [
                { ...newItem },
            ],
            page: 1,
            totalDataCount: 1,
        }

    return result
}

export const updateLibraryTotalData = (state: State.ILibraryState, newData: Service.ILibraryListResponseItem | null): Models.ILibraryTotalData | null => {
    if (!state.libraryTotalData && !newData) {
        return null
    }

    if (!state.libraryTotalData) {
        return null
    }

    if (!newData) {
        return state.libraryTotalData
    }

    return {
        data: state.libraryTotalData.data.map((value: Models.ILibraryTotalDataItem) => {
            if (value.id === newData.id) {
                return {
                    id: value.id,
                    title: newData.title,
                    author: newData.author,
                    isRead: newData.isRead,
                }
            }

            return value
        }),
        page: state.libraryTotalData.page,
        totalDataCount: state.libraryTotalData.totalDataCount,
    }
}

export const deleteLibraryTotalData = (state: State.ILibraryState, newData: Service.ILibraryListResponseItem | null): Models.ILibraryTotalData | null => {
    if (!state.libraryTotalData && !newData) {
        return null
    }

    if (!state.libraryTotalData) {
        return null
    }

    if (!newData) {
        return state.libraryTotalData
    }

    return {
        data: [...state.libraryTotalData.data.filter((value: Models.ILibraryTotalDataItem) => {
            return value.id !== newData.id
        })],
        page: state.libraryTotalData.page,
        totalDataCount: state.libraryTotalData.totalDataCount,
    }
}

export const concateGoalTotalData = (state: State.IGoalState, newData: Service.IGoalListResponse | null): Models.IGoalTotalData | null => {
    if (!state.goalTotalData && !newData) {
        return null
    }

    if (!newData) {
        return state.goalTotalData
            ? { ...state.goalTotalData }
            : null
    }

    const concate: Models.IGoalTotalDataItem[] = state.goalTotalData
        ? [
            ...state.goalTotalData.data,
            ...newData.data.map((value: Service.IGoalListResponseItem) => ({
                id: value.id,
                startDate: value.startDate,
                title: value.title,
                text: value.text,
                comment: value.comment,
                commentTitle: value.commentTitle,
                endDate: value.endDate,
                fileInfoList: value.fileList,
            }))
        ]
        : [
            ...newData.data.map((value: Service.IGoalListResponseItem) => ({
                id: value.id,
                startDate: value.startDate,
                title: value.title,
                text: value.text,
                comment: value.comment,
                commentTitle: value.commentTitle,
                endDate: value.endDate,
                fileInfoList: value.fileList,
            }))
        ]

    const result: Models.IGoalTotalData = {
        data: concate,
        page: newData.page,
        totalDataCount: newData.totalDataCount,
    }

    return result
}

export const createGoalTotalData = (state: State.IGoalState, newData: Service.IGoalListResponseItem | null): Models.IGoalTotalData | null => {
    if (!state.goalTotalData && !newData) {
        return null
    }

    if (!newData) {
        return state.goalTotalData
            ? { ...state.goalTotalData }
            : null
    }

    const newItem: Models.IGoalTotalDataItem = {
        id: newData.id,
        startDate: newData.startDate,
        title: newData.title,
        text: newData.text,
        comment: newData.comment,
        commentTitle: newData.commentTitle,
        endDate: newData.endDate,
        fileInfoList: newData.fileList,
    }

    const result: Models.IGoalTotalData = state.goalTotalData
        ? {
            ...state.goalTotalData,
            data: [
                { ...newItem },
                ...state.goalTotalData.data,
            ],
        }
        : {
            data: [
                { ...newItem },
            ],
            page: 1,
            totalDataCount: 1,
        }

    return result
}

export const updateGoalTotalData = (state: State.IGoalState, newData: Service.IGoalListResponseItem | null): Models.IGoalTotalData | null => {
    if (!state.goalTotalData && !newData) {
        return null
    }

    if (!state.goalTotalData) {
        return null
    }

    if (!newData) {
        return state.goalTotalData
    }

    return {
        data: state.goalTotalData.data.map((value: Models.IGoalTotalDataItem) => {
            if (value.id === newData.id) {
                return {
                    id: value.id,
                    startDate: newData.startDate,
                    title: newData.title,
                    text: newData.text,
                    comment: newData.comment,
                    commentTitle: newData.commentTitle,
                    endDate: newData.endDate,
                    fileInfoList: newData.fileList,
                }
            }

            return value
        }),
        page: state.goalTotalData.page,
        totalDataCount: state.goalTotalData.totalDataCount,
    }
}

export const deleteGoalTotalData = (state: State.IGoalState, newData: Service.IGoalListResponseItem | null): Models.IGoalTotalData | null => {
    if (!state.goalTotalData && !newData) {
        return null
    }

    if (!state.goalTotalData) {
        return null
    }

    if (!newData) {
        return state.goalTotalData
    }

    return {
        data: [...state.goalTotalData.data.filter((value: Models.IGoalTotalDataItem) => {
            return value.id !== newData.id
        })],
        page: state.goalTotalData.page,
        totalDataCount: state.goalTotalData.totalDataCount,
    }
}

export const concatePositionTotalData = (state: State.IBillState, newData: Service.IPositionListResponse | null): Models.IPositionTotalData | null => {
    if (!state.positionTotalData && !newData) {
        return null
    }

    if (!newData) {
        return state.positionTotalData
            ? { ...state.positionTotalData }
            : null
    }

    const concate: Models.IPositionTotalDataItem[] = state.positionTotalData
        ? [
            ...state.positionTotalData.data,
            ...newData.data.map((value: Service.IPositionListResponseItem) => ({
                id: value.id,
                date: value.date,
                ticker: value.ticker,
                currency: value.currency,
                isShort: value.isShort,
                leverage: value.leverage,
                comment: value.comment,
                commentTitle: value.commentTitle,
                inDate: value.inDate,
                outDate: value.outDate,
                result: value.result,
                percent: value.percent,
                amount: value.amount,
                inAmount: value.inAmount,
                outAmount: value.outAmount,
                inPrice: value.inPrice,
                outPrice: value.outPrice,
                inSum: value.inSum,
                outSum: value.outSum,
                fee: value.fee,
                fileInfoList: value.fileInfoList ? [ ...value.fileInfoList ] : null,
                exchangeList: value.exchangeList ? [ ...value.exchangeList ] : null,
            }))
        ]
        : [
            ...newData.data.map((value: Service.IPositionListResponseItem) => ({
                id: value.id,
                date: value.date,
                ticker: value.ticker,
                currency: value.currency,
                isShort: value.isShort,
                leverage: value.leverage,
                comment: value.comment,
                commentTitle: value.commentTitle,
                inDate: value.inDate,
                outDate: value.outDate,
                result: value.result,
                percent: value.percent,
                amount: value.amount,
                inAmount: value.inAmount,
                outAmount: value.outAmount,
                inPrice: value.inPrice,
                outPrice: value.outPrice,
                inSum: value.inSum,
                outSum: value.outSum,
                fee: value.fee,
                fileInfoList: value.fileInfoList ? [ ...value.fileInfoList ] : null,
                exchangeList: value.exchangeList ? [ ...value.exchangeList ] : null,
            }))
        ]

    const result: Models.IPositionTotalData = {
        data: concate,
        page: newData.page,
        totalDataCount: newData.totalDataCount,
    }

    return result
}

export const createPositionTotalData = (state: State.IBillState, newData: Service.IPositionListResponseItem | null): Models.IPositionTotalData | null => {
    if (!state.positionTotalData && !newData) {
        return null
    }

    if (!newData) {
        return state.positionTotalData
            ? { ...state.positionTotalData }
            : null
    }

    const newItem: Models.IPositionTotalDataItem = {
        id: newData.id,
        date: newData.date,
        ticker: newData.ticker,
        currency: newData.currency,
        isShort: newData.isShort,
        leverage: newData.leverage,
        comment: newData.comment,
        commentTitle: newData.commentTitle,
        inDate: newData.inDate,
        outDate: newData.outDate,
        result: newData.result,
        percent: newData.percent,
        amount: newData.amount,
        inAmount: newData.inAmount,
        outAmount: newData.outAmount,
        inPrice: newData.inPrice,
        outPrice: newData.outPrice,
        inSum: newData.inSum,
        outSum: newData.outSum,
        fee: newData.fee,
        fileInfoList: newData.fileInfoList ? [ ...newData.fileInfoList ] : null,
        exchangeList: newData.exchangeList ? [ ...newData.exchangeList ] : null,
    }

    const result: Models.IPositionTotalData = state.positionTotalData
        ? {
            ...state.positionTotalData,
            data: [
                { ...newItem },
                ...state.positionTotalData.data,
            ],
        }
        : {
            data: [
                { ...newItem },
            ],
            page: 1,
            totalDataCount: 1,
        }

    return result
}

export const updatePositionTotalData = (state: State.IBillState, newData: Service.IPositionListResponseItem | null): Models.IPositionTotalData | null => {
    if (!state.positionTotalData && !newData) {
        return null
    }

    if (!state.positionTotalData) {
        return null
    }

    if (!newData) {
        return state.positionTotalData
    }

    return {
        data: state.positionTotalData.data.map((value: Models.IPositionTotalDataItem) => {
            if (value.id === newData.id) {
                return {
                    id: value.id,
                    date: newData.date,
                    ticker: newData.ticker,
                    currency: newData.currency,
                    isShort: newData.isShort,
                    leverage: newData.leverage,
                    comment: newData.comment,
                    commentTitle: newData.commentTitle,
                    inDate: newData.inDate,
                    outDate: newData.outDate,
                    result: newData.result,
                    percent: newData.percent,
                    amount: newData.amount,
                    inAmount: newData.inAmount,
                    outAmount: newData.outAmount,
                    inPrice: newData.inPrice,
                    outPrice: newData.outPrice,
                    inSum: newData.inSum,
                    outSum: newData.outSum,
                    fee: newData.fee,
                    fileInfoList: newData.fileInfoList ? [ ...newData.fileInfoList ] : null,
                    exchangeList: newData.exchangeList ? [ ...newData.exchangeList ] : null,
                }
            }

            return value
        }),
        page: state.positionTotalData.page,
        totalDataCount: state.positionTotalData.totalDataCount,
    }
}

export const deletePositionTotalData = (state: State.IBillState, newData: Service.IPositionListResponseItem | null): Models.IPositionTotalData | null => {
    if (!state.positionTotalData && !newData) {
        return null
    }

    if (!state.positionTotalData) {
        return null
    }

    if (!newData) {
        return state.positionTotalData
    }

    return {
        data: [...state.positionTotalData.data.filter((value: Models.IPositionTotalDataItem) => {
            return value.id !== newData.id
        })],
        page: state.positionTotalData.page,
        totalDataCount: state.positionTotalData.totalDataCount,
    }
}

export const concateExchangeTotalData = (state: State.IBillState, newData: Service.IExchangeResponse[] | null): Models.IExchangeTotalData | null => {
    if (!state.exchangeTotalData && !newData) {
        return null
    }

    if (!newData) {
        return state.exchangeTotalData
            ? { ...state.exchangeTotalData }
            : null
    }

    const concate: Models.IExchangeTotalDataItem[] = state.exchangeTotalData
        ? [
            ...state.exchangeTotalData.data,
            ...newData.map((value: Service.IExchangeResponse) => ({
                id: value.id,
                amount: value.amount,
                inPrice: value.inPrice,
                inDate: value.inDate,
                outPrice: value.outPrice,
                outDate: value.outDate,
                inSum: value.inSum,
                outSum: value.outSum,
            }))
        ]
        : [
            ...newData.map((value: Service.IExchangeResponse) => ({
                id: value.id,
                amount: value.amount,
                inPrice: value.inPrice,
                inDate: value.inDate,
                outPrice: value.outPrice,
                outDate: value.outDate,
                inSum: value.inSum,
                outSum: value.outSum,
            }))
        ]

    const result: Models.IExchangeTotalData = {
        data: concate,
    }

    return result
}

export const createExchangeTotalData = (state: State.IBillState, newData: Service.IExchangeResponse | null): Models.IExchangeTotalData | null => {
    if (!state.exchangeTotalData && !newData) {
        return null
    }

    if (!newData) {
        return state.exchangeTotalData
            ? { ...state.exchangeTotalData }
            : null
    }

    const newItem: Models.IExchangeTotalDataItem = {
        id: newData.id,
        amount: newData.amount,
        inPrice: newData.inPrice,
        inDate: newData.inDate,
        outPrice: newData.outPrice,
        outDate: newData.outDate,
        inSum: newData.inSum,
        outSum: newData.outSum,
    }

    const result: Models.IExchangeTotalData = state.exchangeTotalData
        ? {
            ...state.exchangeTotalData,
            data: [
                { ...newItem },
                ...state.exchangeTotalData.data,
            ],
        }
        : {
            data: [
                { ...newItem },
            ],
        }

    return result
}

export const updateExchangeTotalData = (state: State.IBillState, newData: Service.IExchangeResponse | null): Models.IExchangeTotalData | null => {
    if (!state.exchangeTotalData && !newData) {
        return null
    }

    if (!state.exchangeTotalData) {
        return null
    }

    if (!newData) {
        return state.exchangeTotalData
    }

    return {
        data: state.exchangeTotalData.data.map((value: Models.IExchangeTotalDataItem) => {
            if (value.id === newData.id) {
                return {
                    id: newData.id,
                    amount: newData.amount,
                    inPrice: newData.inPrice,
                    inDate: newData.inDate,
                    outPrice: newData.outPrice,
                    outDate: newData.outDate,
                    inSum: newData.inSum,
                    outSum: newData.outSum,
                }
            }

            return value
        }),
    }
}

export const deleteExchangeTotalData = (state: State.IBillState, newData: Service.IExchangeResponse | null): Models.IExchangeTotalData | null => {
    if (!state.exchangeTotalData && !newData) {
        return null
    }

    if (!state.exchangeTotalData) {
        return null
    }

    if (!newData) {
        return state.exchangeTotalData
    }

    return {
        data: [...state.exchangeTotalData.data.filter((value: Models.IExchangeTotalDataItem) => {
            return value.id !== newData.id
        })],
    }
}

export const convertFileList = (newFileList: Models.IUploadedFile[] | null): Models.IFileInfo[] => {
    if (!newFileList) {
        return []
    }

    return newFileList
        .filter((value: Models.IUploadedFile) => !value.error)
        .map((value: Models.IUploadedFile) => ({
            id: value.fileInfo.id,
            name: value.fileInfo.name
        }))
}

export const concateFileList = (fileList: Models.IFileInfo[] | null, newFileList: Models.IUploadedFile[]): Models.IFileInfo[] => {
    const firstFileList = fileList ? fileList : []
    let secondFileList: Models.IFileInfo[] = []

    newFileList.forEach((value: Models.IUploadedFile) => {
        if (!value.error && value.fileInfo) {
            secondFileList.push({
                id: value.fileInfo.id,
                name: value.fileInfo.name,
            })
        }
    })

    return firstFileList.concat(secondFileList)
}

export const deleteFileList = (fileList: Models.IFileInfo[] | null, fileItem: Service.IFileInfoResponse): Models.IFileInfo[] => {
    if (!fileList) {
        return []
    }

    return fileList.filter((value: Models.IFileInfo) => {
        return value.id !== fileItem.id
    })
}

export const getBillId = (): string => {
    const path: string = window.location.pathname

    if (path.length < 7) {
        return ''
    }

    const idList: string[] = path.split('/').filter((value: string) => value.length > 0 && value !== 'bill')

    if (idList.length === 0) {
        return ''
    }

    return idList[idList.length - 1]
}

export const getDiagramData = (
    mode: Enums.StatisticModeType,
    summary: Service.IStatisticSummaryResponse | null,
    profit: Service.IStatisticProfitResponse | null,
    longShort: Service.IStatisticLongShortResponse | null,
): Models.IDiagramData[] | null => {
    let result: Models.IDiagramData[] | null = null

    if (mode === 'Main' && summary) {
        result = [
            {
                title: 'Прибыльные сделки',
                value: summary.profitPositionsCount,
                color: ColorsPlatform.getDiagramColorByType('Green'),
            },
            {
                title: 'Убыточные сделки',
                value: summary.lossPositionsCount,
                color: ColorsPlatform.getDiagramColorByType('Red'),
            },
        ]
    }

    if (mode === 'Stock' && profit) {
        result = [
            {
                title: 'Прибыль',
                value: profit.data
                    .filter((value: Service.IStatisticProfitResponseItem) => value.value > 0)
                    .reduce((previousValue: number, currentValue: Service.IStatisticProfitResponseItem) => {
                        return previousValue + currentValue.value
                    }, 0),
                color: ColorsPlatform.getDiagramColorByType('Green'),
            },
            {
                title: 'Убыток',
                value: profit.data
                    .filter((value: Service.IStatisticProfitResponseItem) => value.value < 0)
                    .reduce((previousValue: number, currentValue: Service.IStatisticProfitResponseItem) => {
                        return previousValue + currentValue.value
                    }, 0),
                color: ColorsPlatform.getDiagramColorByType('Red'),
            },
        ]
    }

    if (mode === 'Long' && longShort) {
        result = [
            {
                title: 'Лонг',
                value: longShort.longPositionsCount,
                color: ColorsPlatform.getDiagramColorByType('GreenWrasse'),
            },
            {
                title: 'Шорт',
                value: longShort.shortPositionsCount,
                color: ColorsPlatform.getDiagramColorByType('BrightSun'),
            },
        ]
    }

    return result
}
