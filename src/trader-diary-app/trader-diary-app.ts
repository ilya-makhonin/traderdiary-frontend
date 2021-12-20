///<reference path='./index.ts' />

declare module 'trader-diary-app' {
    import React from 'react'
    import {
        Reducer,
        AnyAction,
    } from 'redux'

    import Enums from 'trader-diary-enums'
    import Models from 'trader-diary-models'
    import Schemes from 'trader-diary-schemes'

    export const Config: Models.IConfig
    export const GlobalUtil: Models.IGlobalUtil
    // export const ColorsPlatform: Models.IColorsPlatform
}
