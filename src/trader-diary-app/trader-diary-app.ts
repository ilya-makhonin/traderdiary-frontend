///<reference path='./index.ts' />

declare module 'trader-diary-app' {
    import React from 'react'
    import {
        Reducer,
        AnyAction,
    } from 'redux'

    import { Enums } from 'trader-diary-enums'
    import { Models } from 'trader-diary-models'
    import { Service } from 'trader-diary-service'
    import { Schemes } from 'trader-diary-schemes'

    export namespace State {
        interface IAuthorizationState {
            inputLogin: string,
            inputPassword: string,
            inputAuthorization: boolean,
        }

        interface IMainState {
            inputMainGoal: string | null,
            inputNewBillName: string,
            inputBillNameEdit: Models.IBillNameEdit | null,
            inputMainImage: File | null,
            inputMainGoalEdit: boolean,
            inputNewBill: boolean,
            inputBillDelete: string | null,
            primaryTarget: Models.IServiceResponse<Service.IPrimaryTargetResponse>,
            primaryTargetCreate: Models.IServiceResponse<Service.IPrimaryTargetResponse>,
            billList: Models.IServiceResponse<Service.IBillListResponse>,
            billCreate: Models.IServiceResponse<Service.IBillItemResponse>,
            billItem: Models.IServiceResponse<Service.IBillItemResponse>,
            billUpdate: Models.IServiceResponse<Service.IBillItemResponse>,
            billDelete: Models.IServiceResponse<Service.IBillItemResponse>,
            file: Models.IServiceResponse<any>,
            fileCreate: Models.IServiceResponse<Service.IFileInfoResponse>,
            fileInfo: Models.IServiceResponse<Service.IFileInfoResponse>,
            fileUpdate: Models.IServiceResponse<Service.IFileInfoResponse>,
            fileDelete: Models.IServiceResponse<Service.IFileInfoResponse>,
        }

        interface INoteState {
            inputNewNoteRow: Models.INoteOnChangeNewRowData | null,
            inputFileListForUpload: Models.IFileListForUpload | null,
            inputUploadedFileList: Models.IUploadedFileListData | null,
            inputNoteRow: Models.INoteOnChangeData | null,
            noteTotalData: Models.INoteTotalData | null,
            noteList: Models.IServiceResponse<Service.INoteListResponse>,
            noteCreate: Models.IServiceResponse<Service.INoteListResponseItem>,
            noteItem: Models.IServiceResponse<Service.INoteListResponseItem>,
            noteUpdate: Models.IServiceResponse<Service.INoteListResponseItem>,
            noteDelete: Models.IServiceResponse<Service.INoteListResponseItem>,
            file: Models.IServiceResponse<any>,
            fileCreate: Models.IServiceResponse<Service.IFileInfoResponse>,
            fileListCreate: Models.IServiceResponse<Models.IUploadedFileListData>,
            fileInfo: Models.IServiceResponse<Service.IFileInfoResponse>,
            fileUpdate: Models.IServiceResponse<Service.IFileInfoResponse>,
            fileDelete: Models.IServiceResponse<Service.IFileInfoResponse>,
        }

        interface ILibraryState {
            inputLibraryRow: Models.ILibraryOnChangeData | null,
            libraryTotalData: Models.ILibraryTotalData | null,
            libraryList: Models.IServiceResponse<Service.ILibraryListResponse>,
            bookCreate: Models.IServiceResponse<Service.ILibraryListResponseItem>,
            bookItem: Models.IServiceResponse<Service.ILibraryListResponseItem>,
            bookUpdate: Models.IServiceResponse<Service.ILibraryListResponseItem>,
            bookDelete: Models.IServiceResponse<Service.ILibraryListResponseItem>,
            bookMarkRead: Models.IServiceResponse<Service.IDetail>,
        }

        interface IGoalState {
            inputNewGoalRow: Models.IGoalOnChangeNewRowData | null,
            inputFileListForUpload: Models.IFileListForUpload | null,
            inputUploadedFileList: Models.IUploadedFileListData | null,
            inputGoalRow: Models.IGoalOnChangeData | null,
            goalTotalData: Models.IGoalTotalData | null,
            goalList: Models.IServiceResponse<Service.IGoalListResponse>,
            goalCreate: Models.IServiceResponse<Service.IGoalListResponseItem>,
            goalItem: Models.IServiceResponse<Service.IGoalListResponseItem>,
            goalUpdate: Models.IServiceResponse<Service.IGoalListResponseItem>,
            goalDelete: Models.IServiceResponse<Service.IGoalListResponseItem>,
            file: Models.IServiceResponse<any>,
            fileCreate: Models.IServiceResponse<Service.IFileInfoResponse>,
            fileListCreate: Models.IServiceResponse<Models.IUploadedFileListData>,
            fileInfo: Models.IServiceResponse<Service.IFileInfoResponse>,
            fileUpdate: Models.IServiceResponse<Service.IFileInfoResponse>,
            fileDelete: Models.IServiceResponse<Service.IFileInfoResponse>,
        }

        interface IWatchState {
            inputNewWatchRow: Models.IWatchOnChangeNewRowData | null,
            inputFileListForUpload: Models.IFileListForUpload | null,
            inputUploadedFileList: Models.IUploadedFileListData | null,
            inputWatchRow: Models.IWatchOnChangeData | null,
            watchTotalData: Models.IWatchTotalData | null,
            watchList: Models.IServiceResponse<Service.IWatchListResponse>,
            watchCreate: Models.IServiceResponse<Service.IWatchListResponseItem>,
            watchItem: Models.IServiceResponse<Service.IWatchListResponseItem>,
            watchUpdate: Models.IServiceResponse<Service.IWatchListResponseItem>,
            watchDelete: Models.IServiceResponse<Service.IWatchListResponseItem>,
            file: Models.IServiceResponse<any>,
            fileCreate: Models.IServiceResponse<Service.IFileInfoResponse>,
            fileListCreate: Models.IServiceResponse<Models.IUploadedFileListData>,
            fileInfo: Models.IServiceResponse<Service.IFileInfoResponse>,
            fileUpdate: Models.IServiceResponse<Service.IFileInfoResponse>,
            fileDelete: Models.IServiceResponse<Service.IFileInfoResponse>,
        }

        interface IBillState {
            inputNewPositionRow: Models.IPositionOnChangeNewRowData | null,
            inputFileListForUpload: Models.IFileListForUpload | null,
            inputUploadedFileList: Models.IUploadedFileListData | null,
            inputPositionRow: Models.IPositionOnChangeData | null,

            inputNewExchangeRow: Models.IExchangeOnChangeNewRowData | null,
            inputExchangeRow: Models.IExchangeOnChangeData | null,

            positionTotalData: Models.IPositionTotalData | null,
            exchangeTotalData: Models.IExchangeTotalData | null,

            exchangeCreate: Models.IServiceResponse<Service.IExchangeResponse>,
            exchangeItem: Models.IServiceResponse<Service.IExchangeResponse>,
            exchangeUpdate: Models.IServiceResponse<Service.IExchangeResponse>,
            exchangeDelete: Models.IServiceResponse<Service.IExchangeResponse>,

            positionList: Models.IServiceResponse<Service.IPositionListResponse>,
            positionCreate: Models.IServiceResponse<Service.IPositionListResponseItem>,
            positionItem: Models.IServiceResponse<Service.IPositionListResponseItem>,
            positionUpdate: Models.IServiceResponse<Service.IPositionListResponseItem>,
            positionDelete: Models.IServiceResponse<Service.IPositionListResponseItem>,

            file: Models.IServiceResponse<any>,
            fileCreate: Models.IServiceResponse<Service.IFileInfoResponse>,
            fileListCreate: Models.IServiceResponse<Models.IUploadedFileListData>,
            fileInfo: Models.IServiceResponse<Service.IFileInfoResponse>,
            fileUpdate: Models.IServiceResponse<Service.IFileInfoResponse>,
            fileDelete: Models.IServiceResponse<Service.IFileInfoResponse>,

            billList: Service.IBillItemResponse[] | null,

            inputModalExchange: string | null,
            inputModal: boolean,
            inputEmptyExchangeList: Models.IExchangeTotalDataItem[] | null,
        }

        interface IBillArchiveState {
            inputArchiveBillId: string | null,
            inputModalDeleteBill: boolean,

            inputModalExchange: Service.IArchiveExchangeResponseItem[] | null,
            inputArchiveBill: Models.IArchiveRequestData | null,

            archiveList: Models.IServiceResponse<Service.IArchiveListResponse>,
            archiveCreate: Models.IServiceResponse<Service.IArchiveResponse>,
            archiveItem: Models.IServiceResponse<Service.IArchiveResponse>,
            archiveDelete: Models.IServiceResponse<Service.IArchiveResponse>,
        }

        interface IStatisticState {
            inputMode: Enums.StatisticModeType,
            inputDatePeriodSelect: boolean,
            inputStartDate: Date | null,
            inputEndDate: Date | null,
            inputTicker: string | null,
            ticker: Models.IServiceResponse<Service.ITickerResponseItem[]>,
            statisticSummary: Models.IServiceResponse<Service.IStatisticSummaryResponse>,
            statisticProfit: Models.IServiceResponse<Service.IStatisticProfitResponse>,
            statisticLongShort: Models.IServiceResponse<Service.IStatisticLongShortResponse>,
            inputDiagramDataList: Models.IDiagramData[] | null,
        }

        interface ISettingsState {
            inputBrokerCommission: string | null,
            inputArchiveBill: string | null,
            inputStartArchiveDate: Date | null,
            inputEndArchiveDate: Date | null,
            inputCentFix: Enums.CentFixType,

            billList: Models.IServiceResponse<Service.IBillListResponse>,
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

    export const ListStatistic: React.FunctionComponent<Models.IListStatisticProps>
    export type ListStatistic = React.FunctionComponent<Models.IListStatisticProps>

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
