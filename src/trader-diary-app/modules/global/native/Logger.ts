export const consoleLog = (isMessage: boolean, message?: any, ...optionalParams: any[]): void => {
    if (isMessage) {
        const tsConsole: Console = console
        tsConsole.log(message, ...optionalParams)
    }
}

export const consoleError = (isMessage: boolean, message?: any, ...optionalParams: any[]): void => {
    if (isMessage) {
        const tsConsole: Console = console
        tsConsole.error(message, ...optionalParams)
    }
}

export const consoleInfo = (isMessage: boolean, message?: any, ...optionalParams: any[]): void => {
    if (isMessage) {
        const tsConsole: Console = console
        tsConsole.info(message, ...optionalParams)
    }
}

export const consoleWarning = (isMessage: boolean, message?: any, ...optionalParams: any[]): void => {
    if (isMessage) {
        const tsConsole: Console = console
        tsConsole.warn(message, ...optionalParams)
    }
}
