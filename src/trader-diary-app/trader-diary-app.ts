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
        export interface IAllMashinesState {
            // FIXME - hide tslint error
            test: string,
        }

        export interface IAuthorizationState {
            inputLogin: string,
            inputPassword: string,
            inputAuthorization: boolean,
        }

        export interface IMainState {
            inputMainGoal: string,
            inputNewBillName: string,
            inputMainImage: File | string | null,
            main: Models.IServiceResponse<Models.IMainResponse | null>,
        }

        export interface IRootState {
            reducerAllMashines: IAllMashinesState,
            reducerAuthorization: IAuthorizationState,
            reducerMain: IMainState,
        }
    }

    export class ContainerTraderDiary extends React.PureComponent<any, any> {}

    export const Config: Models.IConfig
    export const GlobalUtil: Models.IGlobalUtil
    export const ColorsPlatform: Models.IColorsPlatform
    export const RootReducer: Reducer<State.IRootState, AnyAction>

    export const Button: React.FunctionComponent<Models.IButtonProps>
    export type Button = React.FunctionComponent<Models.IButtonProps>

    export const NavigateButton: React.FunctionComponent<Models.INavigateButtonProps>
    export type NavigateButton = React.FunctionComponent<Models.INavigateButtonProps>

    export const Checkbox: React.FunctionComponent<Models.ICheckboxProps>
    export type Checkbox = React.FunctionComponent<Models.ICheckboxProps>

    export const Icon: React.FunctionComponent<Models.IIconProps>
    export type Icon = React.FunctionComponent<Models.IIconProps>

    export const Input: React.FunctionComponent<Models.IInputProps>
    export type Input = React.FunctionComponent<Models.IInputProps>

    export const List: React.FunctionComponent<Models.IListProps>
    export type List = React.FunctionComponent<Models.IListProps>

    export const Loader: React.FunctionComponent<Models.ILoaderProps>
    export type Loader = React.FunctionComponent<Models.ILoaderProps>

    export const Point: React.FunctionComponent<Models.IPointProps>
    export type Point = React.FunctionComponent<Models.IPointProps>

    export const Switcher: React.FunctionComponent<Models.ISwitcherProps>
    export type Switcher = React.FunctionComponent<Models.ISwitcherProps>

    export const Text: React.FunctionComponent<Models.ITextProps>
    export type Text = React.FunctionComponent<Models.ITextProps>

    export const TextEditor: React.FunctionComponent<Models.ITextEditorProps>
    export type TextEditor = React.FunctionComponent<Models.ITextEditorProps>
}
