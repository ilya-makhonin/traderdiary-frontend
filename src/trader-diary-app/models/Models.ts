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

    IconSizeTypeList: Enums.IconSizeType[] = [
        'ExtraSmall',
        'Small',
            /** Add size type for Icon component */
        'Large',
        'ExtraLarge',
        'Loader',
        'Regular',
        'FullScreen',
    ]

    IconTypeList: Enums.IconType[] = [
        'CheckboxOn',
        'CheckboxOff',
        'BlueLogo',
        'WhiteLogo',
        'GreenCheck',
        'WhiteLoginCorner',
        'LightBlueQuotes',
    ]

    TextTypeList: Enums.TextType[] = [
        'Questrial',
        'Roboto',
    ]

    TextSizeList: Enums.TextSizeType[] = [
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

    LoaderTypeList: Enums.LoaderType[] = [
        'Default',
        'Overlay',
    ]

    ButtonTypeList: Enums.ButtonType[] = [
        'Default',
        'FullWidth',
        'FullWidthSlim',
        'Icon',
    ]

    InputTypeList: Enums.InputType[] = [
        'Default',
        'Email',
        'Login',
        'Number',
        'Password',
        'Phone',
    ]

    /** Models - END */
}

export const defaultValues = new DefaultValues()
