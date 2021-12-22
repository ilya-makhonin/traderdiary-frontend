import axios from './native/Axios'
import timeCheck from './native/TimeCheck'
import cn from './native/ClassNames'

import {
    consoleLog,
    consoleInfo,
    consoleWarning,
    consoleError,
} from './native/Logger'

import {
    setCookie,
    getCookie,
    deleteCookie,
} from './native/Cookie'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

const GlobalUtil: Models.IGlobalUtil = {
    axios: <T>(
        url: string,
        method: Enums.RequestMethodType,
        data?: Models.IAnyObject,
        params?: Models.IAnyObject,
        headers?: Models.IAnyObject,
    ): Promise<T> => {
        return axios<T>(url, method, data, params, headers)
    },

    logger: {
        log: (isMessage: boolean, message?: any, ...optionalParams: any[]): void => {
            consoleLog(isMessage, message, optionalParams)
        },

        info: (isMessage: boolean, message?: any, ...optionalParams: any[]): void => {
            consoleInfo(isMessage, message, optionalParams)
        },

        warning: (isMessage: boolean, message?: any, ...optionalParams: any[]): void => {
            consoleWarning(isMessage, message, optionalParams)
        },

        error: (isMessage: boolean, message?: any, ...optionalParams: any[]): void => {
            consoleError(isMessage, message, optionalParams)
        },
    },

    checkTime: timeCheck,

    classNames: (...classNames: any): string => {
        return cn(...classNames)
    },

    cookie: {
        setCookie: (name: string, value: any, options?: Models.IOptionsCookie): void => {
            setCookie(name, value, options)
        },
        getCookie: <T>(name: string, json?: boolean): T | null => {
            return getCookie(name, json)
        },
        deleteCookie: (name: string): void => {
            deleteCookie(name)
        },
    },
}

export default GlobalUtil
