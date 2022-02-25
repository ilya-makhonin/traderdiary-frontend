import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

const Colors = {
    white: '#FFFFFF',
    black: '#000000',
    denim: '#0761B4',
    cobalt: '#0047AB',
    lightCobalt: '#0047AB33',
    navy: '#1C1E5E',
    nevada: '#696F79',
    regentGray: '#8692A6',
    link: '#0078D2',
    signature: '#0020334D',
    daintree: '#00203399',
    funBlue: '#1958B4',
    success: '#09B37B',
    green: '#13B54A',
    red: '#E01D1D',
}

const getColorsByType = (type: Enums.ColorType): string => {
    switch (type) {
        case 'White':
            return Colors.white
        case 'Black':
            return Colors.black
        case 'Denim':
            return Colors.denim
        case 'Cobalt':
            return Colors.cobalt
        case 'LightCobalt':
            return Colors.lightCobalt
        case 'Navy':
            return Colors.navy
        case 'Nevada':
            return Colors.nevada
        case 'RegentGray':
            return Colors.regentGray
        case 'Link':
            return Colors.link
        case 'Signature':
            return Colors.signature
        case 'Daintree':
            return Colors.daintree
        case 'FunBlue':
            return Colors.funBlue
        case 'Success':
            return Colors.success
        case 'Green':
            return Colors.green
        case 'Red':
            return Colors.red
        default:
            return Colors.white
    }
}

const getTypeByColor = (color: string): Enums.ColorType => {
    switch (color) {
        case Colors.white:
            return 'White'
        case Colors.black:
            return 'Black'
        case Colors.denim:
            return 'Denim'
        case Colors.cobalt:
            return 'Cobalt'
        case Colors.lightCobalt:
            return 'LightCobalt'
        case Colors.navy:
            return 'Navy'
        case Colors.nevada:
            return 'Nevada'
        case Colors.regentGray:
            return 'RegentGray'
        case Colors.link:
            return 'Link'
        case Colors.signature:
            return 'Signature'
        case Colors.daintree:
            return 'Daintree'
        case Colors.funBlue:
            return 'FunBlue'
        case Colors.success:
            return 'Success'
        case Colors.green:
            return 'Green'
        case Colors.red:
            return 'Red'
        default:
            return 'White'
    }
}

const ColorsPlatform: Models.IColorsPlatform = {
    getColorsByType: getColorsByType,
    getTypeByColor: getTypeByColor,
}

export default ColorsPlatform
