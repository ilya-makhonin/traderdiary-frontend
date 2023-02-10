/**
 * Config for this application.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

const host: string = process.env.HOST || 'http://93.114.128.192:7040'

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

        return host
    },

    getIsDevelopmentMode(): boolean {
        const enveroment: Enums.EnveromentType = this.getEnveroment()

        return enveroment !== 'Production'
    },

    getIsMockEnabled(): Models.IMockEnabled {
        const enveroment: Enums.EnveromentType = this.getEnveroment()
        // const isEnabledMock: boolean = enveroment === 'Development'
        const isEnabledMock: boolean = false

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
