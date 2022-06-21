/**
 * Models for all containers.
 *
 * @author Makhonin I.V.
 * @see
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

/* START - Additional imports for mobile application. */

/* END - Additional imports for mobile application. */

export class DefaultValues {
    boolean: boolean = false
    number: number = 0
    string: string = ''

    /** Models - START */

    Error: Models.IError = {
        type: 'UnknownError',
        message: this.string,
    }

    ServiceStatus: Models.IServiceResponse<null> = {
        phase: 'Never',
        error: null,
        date: null,
        data: null,
    }

    ColorTypeList: Enums.ColorType[] = [
        'White',
        'Black',
        'Denim',
        'Cobalt',
        'Navy',
        'Nevada',
        'RegentGray',
        'Link',
        'Signature',
        'Daintree',
        'FunBlue',
    ]

    IconSizeTypeList: Enums.IconSizeType[] = [
        'XXSmall',
        'ExtraSmall',
        'Small',
        'Large',
        'ExtraLarge',
        'Loader',
        'Regular',
        'FullScreen',
        'Logo',
        'Logout',
        'LoginQuotes',
    ]

    IconTypeList: Enums.IconType[] = [
        'CheckboxOn',
        'CheckboxOff',
        'BlueLogo',
        'WhiteLogo',
        'GreenCheck',
        'WhiteLoginCorner',
        'LightBlueQuotes',
        'BlueLogout',
        'BlueClip',
    ]

    TextTypeList: Enums.TextType[] = [
        'Questrial',
        'Roboto',
    ]

    TextSizeTypeList: Enums.TextSizeType[] = [
        'XXLarge',
        'Extra',
        'H1',
        'H2',
        'Title',
        'SubTitle',
        'Description',
        'Caption',
        'Calibri',
    ]

    TextWeightTypeList: Enums.TextWeightType[] = [
        'Regular',
        'Black',
        'Bold',
        'Light',
        'Medium',
        'Thin',
    ]

    TextWrapTypeList: Enums.TextWrapType[] = [
        'Normal',
        'PreWrap'
    ]

    TextAlignTypeList: Enums.AlignHorizontalType[] = [
        'Left',
        'Center',
        'Right',
    ]

    LoaderTypeList: Enums.LoaderType[] = [
        'Default',
        'Overlay',
    ]

    ButtonTypeList: Enums.ButtonType[] = [
        'Default',
        'FullWidth',
        'FullWidthSlim',
        'Icon',
        'Logout',
    ]

    NavigateButtonTypeList: Enums.NavigateButtonType[] = [
        'Default',
    ]

    InputTypeList: Enums.InputType[] = [
        'Default',
        'Email',
        'Login',
        'Number',
        'Password',
        'Phone',
        'TextArea',
        'Percent',
    ]

    SwitcherTypeList: Enums.SwitcherType[] = [
        'Default',
        'Small',
    ]

    TextEditorTypeList: Enums.TextEditorType[] = [
        'Default',
    ]

    UploaderTypeList: Enums.UploaderType[] = [
        'Default',
        'Table',
        'OneFile',
    ]

    UploaderAcceptFileTypeList: Enums.AcceptUploaderType[] = [
        'Image',
        'Audio',
        'Video',
        'PDF',
        'Word',
        'PowerPoint',
        'Excel',
        'Text',
        'All',
    ]

    CheckboxTypeList: Enums.CheckboxType[] = [
        'Default'
    ]

    DiagramTypeList: Enums.DiagramType[] = [
        'Default'
    ]

    DatepickerTypeList: Enums.DatepickerType[] = [
        'Default',
        'Input',
    ]

    HeaderCompositeTypeList: Enums.HeaderCompositeType[] = [
        'Default'
    ]

    TitleCompositeTypeList: Enums.TitleCompositeType[] = [
        'Default'
    ]

    MainResponse: Models.IMainResponse = {
        mainGoal: '',
        billList: [],
        image: '',
    }

    NoteResponse: Models.INoteResponse = {
        data: [],
    }

    LibraryResponse: Models.ILibraryResponse = {
        data: [],
    }

    GoalResponse: Models.IGoalResponse = {
        data: [],
    }

    WatchResponse: Models.IWatchResponse = {
        data: [],
    }

    BillResponse: Models.IBillResponse = {
        data: [],
    }

    BillArchiveResponse: Models.IBillArchiveResponse = {
        data: [],
    }

    SettingsTabList: Models.ITabItem<Enums.CentFixType>[] = [
        {
            value: 'Zero',
            title: '0'
        },
        {
            value: 'One',
            title: '0.0'
        },
        {
            value: 'Two',
            title: '0.00'
        },
    ]

    /** Models - END */
}

export const defaultValues = new DefaultValues()
