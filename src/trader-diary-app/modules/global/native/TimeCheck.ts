import {
    consoleLog,
    consoleWarning
} from './Logger'

interface IDataTime {
    [key: string]: number,
}

class TimeCheck {
    performanceCheckData: IDataTime = {}

    performanceCheckStart = (performanceLabel: string): void => {
        this.performanceCheckData[performanceLabel] = new Date().getTime()
    }

    performanceCheckStop = (
        performanceLabel: string,
        durationLimit: number,
        isMessage?: boolean
    ): void => {
        let performanceResult: number = Math.floor(new Date().getTime() - this.performanceCheckData[performanceLabel])

        if (performanceResult > durationLimit && performanceResult < 20000) {
            const message: string = `Operation "${performanceLabel}" not optimized! Execution took '${performanceResult}' milliseconds.`
            consoleWarning(!!isMessage, message)
        } else {
            if (performanceResult > 15) {
                const message: string = `Operation "${performanceLabel}" took '${performanceResult}' milliseconds.`
                consoleLog(!!isMessage, message)
            }
        }
    }
}

export default new TimeCheck()
