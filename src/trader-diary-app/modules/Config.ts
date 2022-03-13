/**
 * Config for this application.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

const host: string = process.env.HOST || 'http://194.32.77.67'
const port: string = process.env.PORT || '5010'

const Config: Models.IConfig = {
    getEnveroment(): Enums.EnveromentType {
        const enveroment: Enums.EnveromentType = process.env.ENV
            ? process.env.ENV.toLowerCase() === 'production'
                ? 'Production'
                : process.env.ENV.toLowerCase() === 'testing'
                   ? 'Testing'
                   : 'Development'
            : 'Development'

        return enveroment
    },

    getUrl(): string {
        const enveroment: Enums.EnveromentType = this.getEnveroment()

        if (enveroment === 'Production' || enveroment === 'Testing') {
            return host
        }

        return `${host}:${port}`
    },

    getIsDevelopmentMode(): boolean {
        const enveroment: Enums.EnveromentType = this.getEnveroment()

        return enveroment !== 'Production'
    },

    getIsMockEnabled(): Models.IMockEnabled {
        const enveroment: Enums.EnveromentType = this.getEnveroment()
        const isEnabledMock: boolean = enveroment === 'Development'

        return {
            isEnabledAllMashinesMock: isEnabledMock,
            isEnabledAuthorizationMock: isEnabledMock,
            isEnabledMainMock: isEnabledMock,
            isEnabledNoteMock: isEnabledMock,
            isEnabledLibraryMock: isEnabledMock,
            isEnabledGoalMock: isEnabledMock,
            isEnabledWatchMock: isEnabledMock,
            isEnabledSettingsMock: isEnabledMock,
            isEnabledStatisticMock: isEnabledMock,
            isEnabledBillMock: isEnabledMock,
            isEnabledBillArchiveMock: isEnabledMock,
        }
    }
}

export default Config
