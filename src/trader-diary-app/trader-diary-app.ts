///<reference path='./index.ts' />

declare module 'trader-diary-app' {
    import React from 'react'
    import {
        Reducer,
        AnyAction,
    } from 'redux'

    import { Enums } from 'trader-diary-enums'
    import { Models } from 'trader-diary-models'
    import Schemes from 'trader-diary-schemes'

    export namespace State {
        export interface IAllMashinesState {}

        export interface IRootState {
            reducerAllMashines: IAllMashinesState,
        }
    }

    export class ContainerWateringApp extends React.PureComponent<any, any> {}

    export const Config: Models.IConfig
    export const GlobalUtil: Models.IGlobalUtil
    export const ColorsPlatform: Models.IColorsPlatform
    export const RootReducer: Reducer<State.IRootState, AnyAction>

    export const Icon: React.FunctionComponent<Models.IIconProps>
    export type Icon = React.FunctionComponent<Models.IIconProps>

    export const Checkbox: React.FunctionComponent<Models.ICheckboxProps>
    export type Checkbox = React.FunctionComponent<Models.ICheckboxProps>
}
