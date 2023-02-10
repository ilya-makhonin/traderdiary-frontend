declare module 'trader-diary-enums' {
    export namespace Enums {
        type RequestMethodType = (
            | 'GET'
            | 'POST'
            | 'PUT'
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
            | 'EmptyData'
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

        type DiagramColorType = (
            | 'Green'
            | 'LightGreen'
            | 'Red'
            | 'VioletRed'
            | 'BulgarianRose'
            | 'FauxEucalyptus'
            | 'BrightSun'
            | 'DeepSky'
            | 'DodgerBlue'
            | 'NeonBlue'
            | 'PsychedelicPurple'
            | 'MartianColony'
            | 'GreenWrasse'
            | 'NavyBlue'
            | 'Mindaro'
            | 'HadfieldBlue'
            | 'DragonBall'
            | 'BrightTeal'
            | 'Portage'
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
            | 'AccountVerifier'
            | 'Editing'
            | 'Trash'
            | 'Close'
            | 'FileIcon'

            | 'ArrowLeft'
            | 'ArrowRight'

            | 'Calendar'
            | 'CalendarWithDate'

            | 'DropdownClear'
            | 'DropdownSelect'

            | 'TextEditorBold'
            | 'TextEditorItalic'
            | 'TextEditorUnderline'
            | 'TextEditorLink'
            | 'TextEditorFile'
            | 'TextEditorBlockquote'
        )

        type IconSizeType = (
            | 'ExtraSmall'
            | 'Small'
            | 'Medium'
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

        type LoaderColorType = (
            | 'White'
            | 'Dark'
        )

        type ButtonType = (
            | 'Default'
            | 'FullWidth'
            | 'FullWidthSlim'
            | 'Icon'
            | 'Logout'
            | 'UpperTitleWithCountur'
            | 'RoundIcon'
            | 'ContentWidth'
            | 'Small'
            | 'SmallLink'
            | 'SmallLight'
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
            | 'MainGoal'
            | 'TextEditor'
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
            | 'OneFile'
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

        type ListStatisticType = (
            | 'Default'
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
            | 'Archive'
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
            | 'WithCalendar'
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

        type ArchiveCompositeType = (
            | 'Default'
        )

        type ModalType = (
            | 'Default'
            | 'Glass'
            | 'Dark'
        )

        type ModalCompositeType = (
            | 'Default'
        )

        type PopoverType = (
            | 'Default'
        )

        type StatisticDatePeriodCompositeType = (
            | 'Default'
        )

        type StatisticModeType = (
            | 'Main'
            | 'Money'
            | 'Volume'
            | 'Stock'
            | 'Long'
            | 'Other'
        )

        type WatchTotalDataActionType = (
            | 'Concate'
            | 'Create'
        )

        type TextEditorPanelType = (
            | 'Inline'
            | 'BlockType'
            | 'FontSize'
            | 'FontFamily'
            | 'List'
            | 'TextAlign'
            | 'ColorPicker'
            | 'Link'
            | 'Embedded'
            | 'Emoji'
            | 'Image'
            | 'Remove'
            | 'History'
        )
    }
}
