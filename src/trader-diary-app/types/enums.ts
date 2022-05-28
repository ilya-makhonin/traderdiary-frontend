declare module 'trader-diary-enums' {
    export namespace Enums {
        type RequestMethodType = (
            | 'GET'
            | 'POST'
            | 'DELETE'
        )

        type OffsetDirectionType = (
            | 'Forward'
            | 'Back'
        )

        type ErrorType = (
            | 'WrongJWTToken'
            | 'PermissionDenied'
            | 'ValuesNotFound'
            | 'ValidationError'
            | 'UnknownError'
        )

        type StatusType = (
            | 'InProgress'
            | 'Success'
            | 'Failure'
            | 'Never'
        )

        type EnveromentType = (
            | 'Development'
            | 'Production'
            | 'Testing'
        )

        type ColorType = (
            | 'White'
            | 'Black'
            | 'Denim'
            | 'Cobalt'
            | 'LightCobalt'
            | 'Navy'
            | 'Nevada'
            | 'RegentGray'
            | 'Link'
            | 'Signature'
            | 'Daintree'
            | 'FunBlue'
            | 'Success'
            | 'Green'
            | 'Red'
        )

        type CheckboxType = (
            | 'Default'
        )

        type IconType = (
            | 'CheckboxOn'
            | 'CheckboxOff'
            | 'WhiteLogo'
            | 'BlueLogo'
            | 'GreenCheck'
            | 'WhiteLoginCorner'
            | 'LightBlueQuotes'
            | 'BlueLogout'
            | 'BluePlus'
            | 'BlueClip'
        )

        type IconSizeType = (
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
            | 'XXSmall'
        )

        type AlignHorizontalType = (
            | 'Left'
            | 'Center'
            | 'Right'
        )

        type TextType = (
            | 'Questrial'
            | 'Roboto'
        )

        type TextSizeType = (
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

        type TextWeightType = (
            | 'Regular'
            | 'Black'
            | 'Bold'
            | 'Light'
            | 'Medium'
            | 'Thin'
        )

        type TextWrapType = (
            | 'Normal'
            | 'PreWrap'
        )

        type LoaderType = (
            | 'Default'
            | 'Overlay'
        )

        type ButtonType = (
            | 'Default'
            | 'FullWidth'
            | 'FullWidthSlim'
            | 'Icon'
            | 'Logout'
            | 'UpperTitleWithCountur'
            | 'RoundIcon'
        )

        type NavigateButtonType = (
            | 'Default'
            | 'Big'
            | 'Small'
        )

        type InputType = (
            | 'Default'
            | 'Login'
            | 'Password'
            | 'Number'
            | 'Phone'
            | 'Email'
            | 'TextArea'
            | 'Percent'
        )

        type TextEditorType = (
            | 'Default'
        )

        type SwitcherType = (
            | 'Default'
            | 'Small'
        )

        type UploaderType = (
            | 'Default'
            | 'Table'
        )

        type AcceptUploaderType = (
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

        type HeaderCompositeType = (
            | 'Default'
        )

        type ListType = (
            | 'NavigationHeader'
            | 'NavigationList'
            | 'StatisticList'
        )

        type PointType = (
            | 'Small'
        )

        type ContainerPageType = (
            | 'Note'
            | 'Goal'
            | 'Library'
            | 'Watch'
            | 'Statistic'
            | 'Bill'
        )

        type TitleCompositeType = (
            | 'Default'
        )

        type DiagramType = (
            | 'Default'
        )

        type DatepickerType = (
            | 'Default'
            | 'Input'
        )

        type DatepickerPeriodType = (
            | 'Default'
        )

        type TabType = (
            | 'Default'
        )

        type CentFixType = (
            | 'Zero'
            | 'One'
            | 'Two'
        )

        type DropdownType = (
            | 'Default'
        )
    }
}
