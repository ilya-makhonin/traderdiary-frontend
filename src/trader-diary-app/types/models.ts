declare module 'trader-diary-models' {
    import { Enums } from 'trader-diary-enums'

    import { Action } from 'redux-actions'

    export namespace Models {
        interface IAnyObject {
            [key: string]: any,
        }

        interface IAction<T> extends Action<T> {
            payload: T,
        }

        interface IUrl<P> {
            url: string,
            header: object,
            params?: P,
        }

        /** Service wrapper interfaces - START */
        interface IResponseAxios<T> {
            data: T,
            status: number,
            statusText: string,
            headers: any,
        }

        interface IResponseData<T> {
            data: T,
            status: string,
            headers?: any,
        }

        interface IServiceResponse<T> {
            phase: Enums.StatusType,
            error: IError | null,
            date: Date | null,
            data: T | null,
        }
        /** Service wrapper interfaces - END */

        /** Navigation interfaces - START */
        interface ILinkItem {
            title: string,
            path: string,
            onClick?: () => void,
        }

        interface IRouteItem {
            path: string,
            getComponent: () => React.ReactElement<Element>,
        }

        interface IRouteBillItem {
            path: string,
            getBillPage: () => React.ReactElement<Element>,
        }
        /** Navigation interfaces - END */

        /** GlobalUtil interfaces - START */
        interface IOptionsCookie {
            path?: string,
            domain?: string,
            expires?: Date,
            maxAge?: number,
            secure?: boolean,
            samesite?: string,
            httpOnly?: boolean,
        }

        interface ICookie {
            setCookie: (name: string, value: any, options?: IOptionsCookie) => void,
            getCookie: <T>(name: string, json?: boolean) => T | null,
            deleteCookie: (name: string) => void,
        }

        interface ITimeCheck {
            performanceCheckStart: (performanceLabel: string) => void,
            performanceCheckStop: (performanceLabel: string, durationLimit: number, isMessage?: boolean) => void,
        }

        interface ILogger {
            log: (isMessage: boolean, message?: any, ...optionalParams: any[]) => void,
            info: (isMessage: boolean, message?: any, ...optionalParams: any[]) => void,
            warning: (isMessage: boolean, message?: any, ...optionalParams: any[]) => void,
            error: (isMessage: boolean, message?: any, ...optionalParams: any[]) => void,
        }

        interface IGlobalUtil {
            axios: <T>(
                url: string,
                method: Enums.RequestMethodType,
                data?: any, params?: any, headers?: any
            ) => Promise<T>,
            checkTime: ITimeCheck,
            logger: ILogger,
            classNames: (...classes: any) => string,
            cookie: ICookie,
        }
        /** GlobalUtil interfaces - END */

        /** Config interfaces - START */
        interface IMockEnabled {
            /** Mock settings */
            isEnabledAllMashinesMock: boolean,
            isEnabledAuthorizationMock: boolean,
            isEnabledMainMock: boolean,
            isEnabledNoteMock: boolean,
            isEnabledLibraryMock: boolean,
            isEnabledGoalMock: boolean,
            isEnabledWatchMock: boolean,
            isEnabledBillMock: boolean,
            isEnabledBillArchiveMock: boolean,
            isEnabledSettingsMock: boolean,
            isEnabledStatisticMock: boolean,
        }

        interface IConfig {
            getEnveroment: () => Enums.EnveromentType,
            getUrl: () => string,
            getIsDevelopmentMode: () => boolean,
            getIsMockEnabled: () => IMockEnabled,
        }
        /** Config interfaces - END */

        /** ColorsPlatform interfaces - START */
        interface IColorsPlatform {
            getColorsByType: (type: Enums.ColorType) => string,
            getTypeByColor: (color: string) => Enums.ColorType,
            getDiagramColorList: () => string[],
            getDiagramColorByType: (type: Enums.DiagramColorType) => string,
        }
        /** ColorsPlatform interfaces - END */

        /** Components interfaces - START */
        interface IIconProps {
            type: Enums.IconType,
            size: Enums.IconSizeType,
            rotate?: number,
        }

        interface ICheckboxProps {
            type: Enums.CheckboxType,
            isSelected: boolean,
            isEnabled: boolean,
            onTap: (isSelected: boolean) => void,
        }

        interface ITextProps {
            type: Enums.TextType,
            sizeType: Enums.TextSizeType,
            weightType: Enums.TextWeightType,
            color: Enums.ColorType,
            whiteSpace: Enums.TextWrapType,
            title?: string,
            align?: Enums.AlignHorizontalType,
            children?: React.ReactNode,
        }

        interface ILoaderProps {
            type: Enums.LoaderType,
            colorType: Enums.LoaderColorType,
            backgroundColor?: Enums.ColorType,
            isAbsolute?: boolean,
            isVisible?: boolean,
        }

        interface IButtonProps {
            type: Enums.ButtonType,
            isEnabled: boolean,
            isLoading: boolean,
            children: string | React.ReactElement<IIconProps>,
            color?: Enums.ColorType,
            onClick: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void,
        }

        interface INavigateButtonProps extends Omit<Omit<IButtonProps, 'onClick'>, 'type'> {
            type: Enums.NavigateButtonType,
            isSelected?: boolean,
        }

        interface IInputProps {
            type: Enums.InputType,
            value: string,
            placeholder: string,
            label: string | null,
            onChange: (value: string) => void,
            onFocus?: (value: React.FocusEvent<HTMLInputElement>) => void,
            onBlur?: (value: React.FocusEvent<HTMLInputElement>) => void,
            isError: boolean,
            checkError: (isError: boolean) => void,
        }

        interface ITextEditorExportData {
            title: string,
            text: string,
        }

        interface ITextEditorProps {
            type: Enums.TextEditorType,
            onClickSave: (value: ITextEditorExportData) => void,
            onClickClose: () => void,
            html?: string,
            title?: string,
        }

        interface ISwitcherProps {
            type: Enums.SwitcherType,
            id: string,
            isChecked: boolean,
            onChange: (value: boolean) => void,
            isEnabled: boolean,
        }

        interface IUploaderProps {
            type: Enums.UploaderType,
            onSubmit: (formData: File[]) => void,
            acceptList?: Enums.AcceptUploaderType[],
        }

        interface IListProps {
            type: Enums.ListType,
            dataList: ILinkItem[],
        }

        interface IPointProps {
            type: Enums.PointType,
            colorType: Enums.ColorType,
        }

        interface IDiagramData {
            title: string,
            value: number,
            color?: Enums.ColorType,
        }

        interface  IDiagramDataFormatted {
            title: string,
            value: number,
            color: string,
        }

        interface IDiagramProps {
            type: Enums.DiagramType,
            dataList: IDiagramData[],
        }

        interface IDatepickerProps {
            type: Enums.DatepickerType,
            isEnabled: boolean,
            selectedDate: Date | null,
            onChange: (newDate: Date | null) => void,
        }

        interface IDatepickerPeriodProps {
            type: Enums.DatepickerPeriodType,
            isEnabled: boolean,
            startDate: Date | null,
            endDate: Date | null,
            onChangeStartDate: (newDate: Date) => void,
            onChangeEndDate: (newDate: Date) => void,
        }

        interface ITabItem<T> {
            title: string,
            value: T,
        }

        interface ITabProps<T = string> {
            type: Enums.TabType,
            inputValue: ITabItem<T>,
            dataList: ITabItem<T>[],
            onChange: (value: ITabItem<T>) => void,
        }

        interface IDropdownDataItem {
            id: string,
            title: string,
        }

        interface IDropdownProps {
            type: Enums.DropdownType,
            isEnabled: boolean,
            dataList: IDropdownDataItem[] | null,
            selectedItem: string | null,
            onChange: (value: string) => void,
        }

        interface IModalProps {
            type: Enums.ModalType,
            isVisible: boolean,
            children: React.ReactNode,
            onClickLayout: (() => void) | null,
        }

        interface IPopoverProps {
            type: Enums.PopoverType,
            target: React.ReactNode,
            children: React.ReactNode,
            isOpen: boolean,
            onTapTarget: () => void,
            onTapLayout?: () => void
        }

        interface IPopoverPositionProps {
            type: Enums.PopoverType,
            getTarget: () => React.ReactNode,
            getPopover: (
                onClose: () => void,
            ) => React.ReactNode,
            onClickLayout: (value: string) => void,
            isExtractTargetValue?: boolean,
        }
        /** Components interfaces - END */

        /** Composite interfaces - START */
        interface IContainerPageProps {
            type: Enums.ContainerPageType,
        }

        interface IHeaderCompositeProps {
            type: Enums.HeaderCompositeType,
            sectionList: ILinkItem[],
            connectLink: ILinkItem,
            performLogout: () => void,
        }

        interface ITitleCompositeProps {
            type: Enums.TitleCompositeType,
            title: string,
            description?: string,
            getRightContent?: () => React.ReactNode,
        }

        interface IArchiveCompositeDataItemPeriod {
            start: Date,
            end: Date,
        }

        interface IArchiveCompositeDataItem {
            billId: string,
            date: Date,
            title: string,
            period: IArchiveCompositeDataItemPeriod,
            path: string,
        }

        interface IArchiveCompositeProps {
            type: Enums.ArchiveCompositeType,
            dataList: IArchiveCompositeDataItem[] | null,
            deleteArciveBill: (billId: string) => void,
        }

        interface IModalCompositeProps {
            type: Enums.ModalCompositeType,
            title: string,
            buttonTitle: string,
            onClose: () => void,
            onClick: () => void,
        }

        interface IStatisticDatePeriodCompositeProps {
            type: Enums.StatisticDatePeriodCompositeType,
            startDate: Date | null,
            endDate: Date | null,
            onChangeStartDate: (newDate: Date) => void,
            onChangeEndDate: (newDate: Date) => void,
            onClickConfirm: () => void,
            onClickClose: () => void,
        }
        /** Composite interfaces - END */

        /** Models - START */
        interface IError {
            type: Enums.ErrorType,
            message: string,
        }

        interface ISprinklerResponse {
            // FIXME - hide tslint error
            [key: string]: string,
        }

        interface IMainBillItem {
            id: string,
            title: string,
        }

        interface IMainResponse {
            mainGoal: string,
            billList: IMainBillItem[],
            image: string,
        }

        interface IBillResponseItem {
            id: string,
            tiker: string,
            dateBuy: Date,
            countBuy: number,
            costBuy: number,
            currency: string,
            tax: string,
            dateSell: Date,
            countSell: number,
            costSell: number,
            isShort: boolean,
            comment: string,
        }

        interface IBillResponse {
            data: IBillResponseItem[],
        }

        interface IBillArchiveResponse {
            data: IBillResponseItem[],
        }

        interface INoteResponseItem {
            id: string,
            date: Date,
            noteText: string,
        }

        interface INoteResponse {
            data: INoteResponseItem[],
        }

        interface ILibraryResponseItem {
            id: string,
            title: string,
            author: string,
            isRead: boolean,
        }

        interface ILibraryResponse {
            data: ILibraryResponseItem[],
        }

        interface IGoalResponseItem {
            id: string,
            date: Date,
            goalText: string,
            comment: string,
            finishDate: Date,
            otherComment: string,
        }

        interface IGoalResponse {
            data: IGoalResponseItem[],
        }

        interface IWatchResponseItem {
            id: string,
            date: Date,
            tiker: string,
            comment: string,
            fileList: FileList | null,
        }

        interface IWatchResponse {
            data: IWatchResponseItem[],
        }

        interface IStatisticDiagramItem {
            id: string,
            title: string,
            value: number,
            color?: Enums.ColorType,
        }

        interface IRowNoteData {
            id: string,
            date: Date,
            text: string,
            fileList: File[],
            isNewRow: boolean,
        }
        /** Models - END */
    }
}
