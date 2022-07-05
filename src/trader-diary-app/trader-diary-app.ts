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
        interface IAuthorizationState {
            inputLogin: string,
            inputPassword: string,
            inputAuthorization: boolean,
        }

        interface IMainState {
            inputMainGoal: string,
            inputNewBillName: string,
            inputMainImage: File | string | null,
            inputMainGoalEdit: boolean,
            inputNewBill: boolean,
            main: Models.IServiceResponse<Models.IMainResponse | null>,
        }

        interface INoteState {
            inputNewRow: Models.IRowNoteData | null,
            note: Models.IServiceResponse<Models.INoteResponse | null>,
        }

        interface ILibraryState {
            library: Models.IServiceResponse<Models.ILibraryResponse | null>,
        }

        interface IGoalState {
            goal: Models.IServiceResponse<Models.IGoalResponse | null>,
        }

        interface IWatchState {
            watch: Models.IServiceResponse<Models.IWatchResponse | null>,
        }

        interface IBillState {
            bill: Models.IServiceResponse<Models.IBillResponse | null>,
        }

        interface IBillArchiveState {
            inputArchiveBillId: string,
            inputModalDeleteBill: boolean,
            bill: Models.IServiceResponse<Models.IBillResponse | null>,
        }

        interface IStatisticState {
            test: string
            inputDatePeriodSelect: boolean,
            inputStartDate: Date | null,
            inputEndDate: Date | null,
        }

        interface ISettingsState {
            inputBrokerCommission: string | null,
            inputArchiveBill: string | null,
            inputStartArchiveDate: Date | null,
            inputEndArchiveDate: Date | null,
            inputCentFix: Enums.CentFixType,

            billList: Models.IMainBillItem[] | null,
        }

        interface IRootState {
            reducerAuthorization: IAuthorizationState,
            reducerMain: IMainState,
            reducerNote: INoteState,
            reducerLibrary: ILibraryState,
            reducerGoal: IGoalState,
            reducerWatch: IWatchState,
            reducerBill: IBillState,
            reducerBillArchive: IBillArchiveState,
            reducerSettings: ISettingsState,
            reducerStatistic: IStatisticState,
        }
    }

    interface IContainerProps {
        containerName: string,
    }

    export class ContainerNote extends React.PureComponent<IContainerProps> {}
    export class ContainerLibrary extends React.PureComponent<IContainerProps> {}
    export class ContainerGoal extends React.PureComponent<IContainerProps> {}
    export class ContainerWatch extends React.PureComponent<IContainerProps> {}
    export class ContainerSettings extends React.PureComponent<IContainerProps> {}
    export class ContainerStatistic extends React.PureComponent<IContainerProps> {}
    export class ContainerBill extends React.PureComponent<IContainerProps> {}
    export class ContainerBillArchive extends React.PureComponent<IContainerProps> {}
    export class ContainerMain extends React.PureComponent<IContainerProps> {}
    export class ContainerPage extends React.PureComponent<Models.IContainerPageProps> {}
    export class ContainerTraderDiary extends React.PureComponent<IContainerProps> {}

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

    export const Datepicker: React.FunctionComponent<Models.IDatepickerProps>
    export type Datepicker = React.FunctionComponent<Models.IDatepickerProps>

    export const DatepickerPeriod: React.FunctionComponent<Models.IDatepickerPeriodProps>
    export type DatepickerPeriod = React.FunctionComponent<Models.IDatepickerPeriodProps>

    export const Diagram: React.FunctionComponent<Models.IDiagramProps>
    export type Diagram = React.FunctionComponent<Models.IDiagramProps>

    export const Dropdown: React.FunctionComponent<Models.IDropdownProps>
    export type Dropdown = React.FunctionComponent<Models.IDropdownProps>

    export const Icon: React.FunctionComponent<Models.IIconProps>
    export type Icon = React.FunctionComponent<Models.IIconProps>

    export const Input: React.FunctionComponent<Models.IInputProps>
    export type Input = React.FunctionComponent<Models.IInputProps>

    export const List: React.FunctionComponent<Models.IListProps>
    export type List = React.FunctionComponent<Models.IListProps>

    export const Loader: React.FunctionComponent<Models.ILoaderProps>
    export type Loader = React.FunctionComponent<Models.ILoaderProps>

    export const Modal: React.FunctionComponent<Models.IModalProps>
    export type Modal = React.FunctionComponent<Models.IModalProps>

    export const Point: React.FunctionComponent<Models.IPointProps>
    export type Point = React.FunctionComponent<Models.IPointProps>

    export const Popover: React.FunctionComponent<Models.IPopoverProps>
    export type Popover = React.FunctionComponent<Models.IPopoverProps>

    export const PopoverPosition: React.FunctionComponent<Models.IPopoverPositionProps>
    export type PopoverPosition = React.FunctionComponent<Models.IPopoverPositionProps>

    export const Switcher: React.FunctionComponent<Models.ISwitcherProps>
    export type Switcher = React.FunctionComponent<Models.ISwitcherProps>

    export class Tab<T> extends React.PureComponent<Models.ITabProps<T>> {}

    export const Text: React.FunctionComponent<Models.ITextProps>
    export type Text = React.FunctionComponent<Models.ITextProps>

    export const TextEditor: React.FunctionComponent<Models.ITextEditorProps>
    export type TextEditor = React.FunctionComponent<Models.ITextEditorProps>

    export const Uploader: React.FunctionComponent<Models.IUploaderProps>
    export type Uploader = React.FunctionComponent<Models.IUploaderProps>

    export const ArchiveComposite: React.FunctionComponent<Models.IArchiveCompositeProps>
    export type ArchiveComposite = React.FunctionComponent<Models.IArchiveCompositeProps>

    export const HeaderComposite: React.FunctionComponent<Models.IHeaderCompositeProps>
    export type HeaderComposite = React.FunctionComponent<Models.IHeaderCompositeProps>

    export const ModalComposite: React.FunctionComponent<Models.IModalCompositeProps>
    export type ModalComposite = React.FunctionComponent<Models.IModalCompositeProps>

    export const StatisticDatePeriodComposite: React.FunctionComponent<Models.IStatisticDatePeriodCompositeProps>
    export type StatisticDatePeriodComposite = React.FunctionComponent<Models.IStatisticDatePeriodCompositeProps>

    export const TitleComposite: React.FunctionComponent<Models.ITitleCompositeProps>
    export type TitleComposite = React.FunctionComponent<Models.ITitleCompositeProps>
}
