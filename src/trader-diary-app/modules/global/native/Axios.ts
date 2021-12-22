import defaultAxios from 'axios'
import {
    Method,
    AxiosResponse,
    AxiosRequestConfig,
} from 'axios'

import { Models } from 'trader-diary-models'

const axios = <T>(
    url: string,
    method: Method,
    data?: Models.IAnyObject,
    params?: Models.IAnyObject,
    headers?: any,
): Promise<any> => {
    return new Promise<AxiosResponse<T>>((
        resolve: (value: AxiosResponse<T>) => void,
        reject: (reason: Models.IError) => void
    ): void => {
        const config: AxiosRequestConfig = {
            url: url,
            method: method,
            data: data,
            params: params,
            headers: headers,
        }

        defaultAxios(config)
            .then((value: AxiosResponse<T>): void => {
                resolve(value)
            })
            .catch((reason: any): void => {
                reject(reason)
            })
    })
}

export default axios
