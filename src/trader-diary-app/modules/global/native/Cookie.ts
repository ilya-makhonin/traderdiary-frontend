import { Models } from 'trader-diary-models'

import { consoleWarning } from './Logger'

const isDev: boolean = true   // TODO -Error import Config object

const setParam = (param: string, value: any): string => {
    return `${param}=${value}; `
}

export const getCookie = <T>(name: string, json: boolean = false): T | null  => {
    if (!name) {
        return null
    }

    const matches: RegExpMatchArray | null = document.cookie.match(new RegExp(
        '(?:^|; )' + name.replace(/([.$?*|{}()\[\]\\\/+^])/g, '\\$1') + '=([^;]*)'
    ))

    if (matches) {
      // FIXME - Error of returned type (not generic)
        let result: any = decodeURIComponent(matches[1])

        if (json) {
            try {
                return JSON.parse(result)
            } catch (error) {
                consoleWarning(isDev, error)
            }
        }

        return result
    }

    return null
}

export const setCookie = (name: string, value: any, options?: Models.IOptionsCookie): void => {
    if (!name) {
        return
    }

    if (value instanceof Object) {
        value = JSON.stringify(value)
    }

    options = options ? options : {}

    let updatedCookie: string = setParam(encodeURIComponent(name), encodeURIComponent(value))

    updatedCookie += setParam('path', options.path ? options.path : '/')

    if (options.expires) {
        updatedCookie += setParam('expires', options.expires.toUTCString())
    }

    if (options.domain) {
        updatedCookie += setParam('domain', options.domain)
    }

    if (options.maxAge) {
        updatedCookie += setParam('max-age', options.maxAge)
    }

    if (options.samesite) {
        updatedCookie += setParam('samesite', options.samesite)
    }

    if (options.secure) {
        updatedCookie += 'secure; '
    }

    if (options.httpOnly) {
        updatedCookie += 'httpOnly;'
    }

    document.cookie = updatedCookie.trim()
}

export const deleteCookie = (name: string): void => {
    setCookie(name, '', {
        expires: new Date(),
        path: '/'
    })
}
