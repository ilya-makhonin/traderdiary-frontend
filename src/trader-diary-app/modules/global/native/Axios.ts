import defaultAxios from 'axios'
import {
    Method,
    AxiosInstance,
    AxiosResponse,
    AxiosRequestConfig,
} from 'axios'

import { Config } from 'trader-diary-app'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

const axios = <T>(
    url: string,
    method: Method,
    data?: Models.IAnyObject,
    params?: Models.IAnyObject,
    headers?: any,
): Promise<any> => {
    return new Promise<AxiosResponse<T>>((
        resolve: (value: AxiosResponse<T>) => void,
        reject: (reason: Service.IError) => void
    ): void => {
        const instance: AxiosInstance = defaultAxios.create({
            baseURL: Config.getUrl(),
        })

        const config: AxiosRequestConfig = {
            url: url,
            method: method,
            data: data,
            params: params,
            headers: headers,
        }

        instance(config)
            .then((value: AxiosResponse<T>): void => {
                resolve(value)
            })
            .catch((reason: any): void => {
                reject(reason)
            })
    })
}

export default axios
