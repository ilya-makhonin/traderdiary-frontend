/**
 * Models for all containers.
 *
 * @author Makhonin I.V.
 * @see
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

/* START - Additional imports for mobile application. */

/* END - Additional imports for mobile application. */

export class DefaultValues {
    boolean: boolean = false
    number: number = 0
    string: string = ''

    /** Models - START */

    Error: Service.IError = {
        type: 'UnknownError',
        message: this.string,
    }

    ServiceStatus: Models.IServiceResponse<any> = {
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

    MainResponse: Service.IMainResponse = {
        mainGoal: '',
        billList: [],
        image: '',
    }

    NoteResponse: Service.INoteResponse = {
        data: [],
    }

    BookItem: Service.ILibraryListResponseItem = {
        id: this.string,
        author: this.string,
        title: this.string,
        isRead: this.boolean,
    }

    BookDetail: Service.IDetail = {
        id: this.string,
        detail: this.string,
    }

    LibraryResponse: Service.ILibraryListResponse = {
        data: [],
        page: 0,
        totalDataCount: 0,
    }

    GoalResponse: Service.IGoalResponse = {
        data: [],
    }

    WatchItem: Service.IWatchListResponseItem = {
        id: this.string,
        date: new Date(),
        tiker: this.string,
        commentTitle: this.string,
        comment: this.string,
        fileList: null,
    }

    WatchResponse: Service.IWatchListResponse = {
        data: [],
        page: this.number,
        totalDataCount: this.number,
    }

    NoteItem: Service.INoteListResponseItem = {
        id: this.string,
        date: new Date(),
        title: this.string,
        comment: this.string,
        fileList: null,
    }

    GoalItem: Service.IGoalListResponseItem = {
        id: this.string,
        startDate: new Date(),
        title: this.string,
        text: this.string,
        comment: this.string,
        commentTitle: this.string,
        endDate: new Date(),
        fileList: null,
    }

    PositionItem: Service.IPositionListResponseItem = {
        id: this.string,
        date: new Date(),
        ticker: this.string,
        currency: this.string,
        isShort: this.boolean,
        leverage: this.number,
        comment: this.string,
        commentTitle: this.string,
        inDate: new Date(),
        outDate: new Date(),
        result: this.number,
        percent: this.number,
        amount: this.number,
        inAmount: this.number,
        outAmount: this.number,
        inPrice: this.number,
        outPrice: this.number,
        inSum: this.number,
        outSum: this.number,
        fee: this.number,
        fileInfoList: null,
        exchangeList: null,
    }

    ExchangeItem: Service.IExchangeResponse = {
        id: this.string,
        amount: this.number,
        inPrice: null,
        inDate: null,
        outPrice: null,
        outDate: null,
        inSum: null,
        outSum: null,
    }

    BillResponse: Service.IBillResponse = {
        data: [],
    }

    BillArchiveResponse: Service.IBillArchiveResponse = {
        data: [],
    }

    FileItem: Service.IFileInfoResponse = {
        id: this.string,
        name: this.string,
        date: new Date(),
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
