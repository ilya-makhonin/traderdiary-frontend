declare module 'trader-diary-enums' {
    export namespace Enums {
        export type RequestMethodType = (
            | 'GET'
            | 'POST'
            | 'DELETE'
        )

        export type OffsetDirectionType = (
            | 'Forward'
            | 'Back'
        )

        export type ErrorType = (
            | 'WrongJWTToken'
            | 'PermissionDenied'
            | 'ValuesNotFound'
            | 'ValidationError'
            | 'UnknownError'
        )

        export type StatusType = (
            | 'InProgress'
            | 'Success'
            | 'Failure'
            | 'Never'
        )

        export type EnveromentType = (
            | 'Development'
            | 'Production'
            | 'Testing'
        )

        export type ColorType = (
            | 'White'
            | 'Black'
            | 'Denim'
            | 'Cobalt'
            | 'Navy'
            | 'Nevada'
            | 'RegentGray'
            | 'Link'
            | 'Signature'
            | 'Daintree'
            | 'FunBlue'
        )

        export type CheckboxType = (
            | 'Default'
        )

        export type IconType = (
            | 'CheckboxOn'
            | 'CheckboxOff'
            | 'WhiteLogo'
            | 'BlueLogo'
            | 'GreenCheck'
            | 'WhiteLoginCorner'
            | 'LightBlueQuotes'
            | 'BlueLogout'
            | 'BluePlus'
        )

        export type IconSizeType = (
            | 'ExtraSmall'
            | 'Small'
            /** Add size type for Icon component */
            | 'Large'
            | 'ExtraLarge'
            | 'Loader'
            | 'Regular'
            | 'FullScreen'
            | 'Logo'
            | 'LoginQuotes'
            | 'Logout'
        )

        export type AlignHorizontalType = (
            | 'Left'
            | 'Center'
            | 'Right'
        )

        export type TextType = (
            | 'Questrial'
            | 'Roboto'
        )

        export type TextSizeType = (
            | 'XXLarge'
            | 'Extra'
            | 'H1'
            | 'H2'
            | 'Title'
            | 'SubTitle'
            | 'Description'
            | 'Caption'
            | 'Calibri'
        )

        export type TextWeightType = (
            | 'Regular'
            | 'Black'
            | 'Bold'
            | 'Light'
            | 'Medium'
            | 'Thin'
        )

        export type TextWrapType = (
            | 'Normal'
            | 'PreWrap'
        )

        export type LoaderType = (
            | 'Default'
            | 'Overlay'
        )

        export type ButtonType = (
            | 'Default'
            | 'FullWidth'
            | 'FullWidthSlim'
            | 'Icon'
            | 'Logout'
        )

        export type NavigateButtonType = (
            | 'Default'
            | 'Big'
            | 'Small'
        )

        export type InputType = (
            | 'Default'
            | 'Login'
            | 'Password'
            | 'Number'
            | 'Phone'
            | 'Email'
        )

        export type TextEditorType = (
            | 'Default'
        )

        export type SwitcherType = (
            | 'Default'
            | 'Small'
        )

        export type UploaderType = (
            | 'Default'
        )

        export type AcceptUploaderType = (
            | 'Image'
            | 'Audio'
            | 'Video'
            | 'PDF'
            | 'Word'
            | 'PowerPoint'
            | 'Excel'
            | 'Text'
            | 'All'
        )

        export type HeaderCompositeType = (
            | 'Default'
        )

        export type ListType = (
            | 'NavigationHeader'
            | 'NavigationList'
        )

        export type PointType = (
            | 'Small'
        )
    }
}
