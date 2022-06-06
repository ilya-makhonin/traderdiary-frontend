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

const DiagramColors = {
    Green: '#08BE67',
    LightGreen: '#3EC95C',
    Red: '#B60202',
    VioletRed: '#E75541',
    BulgarianRose: '#EE5F5F',
    FauxEucalyptus: '#36F097',
    BrightSun: '#3DFFDC',
    DeepSky: '#1ED6FF',
    DodgerBlue: '#268AFF',
    NeonBlue: '#5A3FFF',
    PsychedelicPurple: '#A51EFA',
    MartianColony: '#10E5E6',
    GreenWrasse: '#23FF82',
    NavyBlue: '#0F00E6',
    Mindaro: '#6963E6',
    HadfieldBlue: '#4399FA',
    DragonBall: '#1DFF29',
    BrightTeal: '#05E6BB',
    Portage: '#8782E6',
}

const getDiagramColorList = (): string[] => {
    return [
        DiagramColors.Green,
        DiagramColors.LightGreen,
        DiagramColors.Red,
        DiagramColors.VioletRed,
        DiagramColors.BulgarianRose,
        DiagramColors.FauxEucalyptus,
        DiagramColors.BrightSun,
        DiagramColors.DeepSky,
        DiagramColors.DodgerBlue,
        DiagramColors.NeonBlue,
        DiagramColors.PsychedelicPurple,
        DiagramColors.MartianColony,
        DiagramColors.GreenWrasse,
        DiagramColors.NavyBlue,
        DiagramColors.Mindaro,
        DiagramColors.HadfieldBlue,
        DiagramColors.DragonBall,
        DiagramColors.BrightTeal,
        DiagramColors.Portage,
    ]
}

const getDiagramColorByType = (type: Enums.DiagramColorType): string => {
    switch (type) {
        case 'Green':
            return DiagramColors.Green
        case 'LightGreen':
            return DiagramColors.LightGreen
        case 'Red':
            return DiagramColors.Red
        case 'VioletRed':
            return DiagramColors.VioletRed
        case 'BulgarianRose':
            return DiagramColors.BulgarianRose
        case 'FauxEucalyptus':
            return DiagramColors.FauxEucalyptus
        case 'BrightSun':
            return DiagramColors.BrightSun
        case 'DeepSky':
            return DiagramColors.DeepSky
        case 'DodgerBlue':
            return DiagramColors.DodgerBlue
        case 'NeonBlue':
            return DiagramColors.NeonBlue
        case 'PsychedelicPurple':
            return DiagramColors.PsychedelicPurple
        case 'MartianColony':
            return DiagramColors.MartianColony
        case 'GreenWrasse':
            return DiagramColors.GreenWrasse
        case 'NavyBlue':
            return DiagramColors.NavyBlue
        case 'Mindaro':
            return DiagramColors.Mindaro
        case 'HadfieldBlue':
            return DiagramColors.HadfieldBlue
        case 'DragonBall':
            return DiagramColors.DragonBall
        case 'BrightTeal':
            return DiagramColors.BrightTeal
        case 'Portage':
            return DiagramColors.Portage
        default:
            return DiagramColors.Green
    }
}

const ColorsPlatform: Models.IColorsPlatform = {
    getColorsByType: getColorsByType,
    getTypeByColor: getTypeByColor,
    getDiagramColorList: getDiagramColorList,
    getDiagramColorByType: getDiagramColorByType,
}

export default ColorsPlatform
