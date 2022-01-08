declare module 'trader-diary-models' {
    import { Enums } from 'trader-diary-enums'

    import {Action} from 'redux-actions'

    export namespace Models {
        export interface IAnyObject {
            [key: string]: any,
        }

        export interface IAction<T> extends Action<T> {
            payload: T,
        }

        export interface IUrl<P> {
            url: string,
            header: object,
            params?: P,
        }

        /** Service wrapper interfaces - START */
        export interface IResponseAxios<T> {
            data: T,
            status: number,
            statusText: string,
            headers: any,
        }

        export interface IResponseData<T> {
            data: T,
            status: string,
            headers?: any,
        }

        export interface IServiceResponse<T> {
            phase: Enums.StatusType,
            error: IError | null,
            date: Date | null,
            data: T | null,
        }
        /** Service wrapper interfaces - END */

        /** Navigation interfaces - START */
        export interface ILinkItem {
            title: string,
            path: string,
        }

        export interface IRouteItem {
            path: string,
            Component: React.ReactElement<Element>,
        }

        export interface IRouteBillItem {
            path: string,
            getBillPage: () => React.ReactElement<Element>,
        }
        /** Navigation interfaces - END */

        /** GlobalUtil interfaces - START */
        export interface IOptionsCookie {
            path?: string,
            domain?: string,
            expires?: Date,
            maxAge?: number,
            secure?: boolean,
            samesite?: string,
            httpOnly?: boolean,
        }

        export interface ICookie {
            setCookie: (name: string, value: any, options?: IOptionsCookie) => void,
            getCookie: <T>(name: string, json?: boolean) => T | null,
            deleteCookie: (name: string) => void,
        }

        export interface ITimeCheck {
            performanceCheckStart: (performanceLabel: string) => void,
            performanceCheckStop: (performanceLabel: string, durationLimit: number, isMessage?: boolean) => void,
        }

        export interface ILogger {
            log: (isMessage: boolean, message?: any, ...optionalParams: any[]) => void,
            info: (isMessage: boolean, message?: any, ...optionalParams: any[]) => void,
            warning: (isMessage: boolean, message?: any, ...optionalParams: any[]) => void,
            error: (isMessage: boolean, message?: any, ...optionalParams: any[]) => void,
        }

        export interface IGlobalUtil {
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
        }

        export interface IConfig {
            getEnveroment: () => Enums.EnveromentType,
            getUrl: () => string,
            getIsDevelopmentMode: () => boolean,
            getIsMockEnabled: () => IMockEnabled,
        }
        /** Config interfaces - END */

        /** ColorsPlatform interfaces - START */
        export interface IColorsPlatform {
            getColorsByType: (type: Enums.ColorType) => string,
            getTypeByColor: (color: string) => Enums.ColorType,
        }
        /** ColorsPlatform interfaces - END */

        /** Components interfaces - START */
        export interface IIconProps {
            type: Enums.IconType,
            size: Enums.IconSizeType,
            rotate?: number,
        }

        export interface ICheckboxProps {
            type: Enums.CheckboxType,
            isSelected: boolean,
            isEnabled: boolean,
            onTap: (isSelected: boolean) => void,
        }

        export interface ITextProps {
            type: Enums.TextType,
            sizeType: Enums.TextSizeType,
            weightType: Enums.TextWeightType,
            color: Enums.ColorType,
            whiteSpace: Enums.TextWrapType,
            title?: string,
            align?: Enums.AlignHorizontalType,
            children?: React.ReactNode,
        }

        export interface ILoaderProps {
            type: Enums.LoaderType,
            isVisible?: boolean,
        }

        export interface IButtonProps {
            type: Enums.ButtonType,
            isEnabled: boolean,
            isLoading: boolean,
            children: string | React.ReactElement<IIconProps>
            onClick: () => void,
        }

        export interface INavigateButtonProps extends Omit<Omit<IButtonProps, 'onClick'>, 'type'> {
            type: Enums.NavigateButtonType,
            isSelected?: boolean,
        }

        export interface IInputProps {
            type: Enums.InputType,
            value: string,
            placeholder: string,
            label: string | null,
            onChange: (value: string) => void,
            onFocus?: (value: React.FocusEvent<HTMLInputElement>) => void,
            onBlur?: (value: React.FocusEvent<HTMLInputElement>) => void,
            isError: boolean,
            checkError: (isError: boolean) => void
        }

        export interface ITextEditorProps {
            type: Enums.TextEditorType,
            onExport: (value: string) => void,
            html?: string
        }

        export interface ISwitcherProps {
            type: Enums.SwitcherType,
            id: string,
            isChecked: boolean,
            onChange: (value: boolean) => void,
            isEnabled: boolean,
        }

        export interface IUploaderProps {
            type: Enums.UploaderType,
            onSubmit: (formData: FormData) => void,
            acceptList?: Enums.AcceptUploaderType[],
        }

        export interface IListProps {
            type: Enums.ListType,
            dataList: ILinkItem[],
        }

        export interface IPointProps {
            type: Enums.PointType,
            colorType: Enums.ColorType,
        }
        /** Components interfaces - END */

        /** Composite interfaces - START */
        export interface IHeaderCompositeProps {
            type: Enums.HeaderCompositeType,
            sectionList: ILinkItem[],
            connectLink: ILinkItem,
            performLogout: () => void,
        }
        /** Composite interfaces - END */

        /** Models - START */
        export interface IError {
            type: Enums.ErrorType,
            message: string,
        }

        export interface ISprinklerResponse {
            // FIXME - hide tslint error
            [key: string]: string,
        }

        export interface IMainResponse {
            mainGoal: string,
            billList: ILinkItem[],
            image: string,
        }
        /** Models - END */
    }
}
