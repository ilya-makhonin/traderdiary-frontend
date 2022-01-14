import {createUseStyles} from 'react-jss'

import { Models } from 'trader-diary-models'
import * as util from '../../../common/Util'

import { ColorsPlatform } from 'trader-diary-app'

import '../../../common/CommonStyles.css'

const Styles = createUseStyles({
    xxl: {
        fontSize: 40,
        letterSpacing: -0.64,
        opacity: 1.0,
    },
    extra: {
        fontSize: 30,
        letterSpacing: -0.64,
        opacity: 1.0,
    },
    h1: {
        fontSize: 24,
        letterSpacing: -0.64,
        opacity: 1.0,
    },
    h2: {
        fontSize: 22,
        letterSpacing: -0.64,
        opacity: 1.0,
    },
    title: {
        fontSize: 20,
        letterSpacing: -0.64,
        opacity: 1.0,
        lineHeight: '38px',
    },
    subTitle: {
        fontSize: 18,
        letterSpacing: -0.64,
        opacity: 1.0,
    },
    description: {
        fontSize: 16,
        letterSpacing: -0.64,
        opacity: 1.0,
    },
    caption: {
        fontSize: 14,
        letterSpacing: -0.64,
        opacity: 1.0,
    },
    calibri: {
        fontSize: 12,
        letterSpacing: -0.64,
        opacity: 1.0,
    },

    // TODO - разные шрифты
    questrialRegular: {
        fontFamily: 'Questrial',
    },
    questrialBlack: {
        fontFamily: 'Questrial',
        fontWeight: 'bolder',
    },
    questrialBold: {
        fontFamily: 'Questrial',
        fontWeight: 'bold',
    },
    questrialLight: {
        fontFamily: 'Questrial',
        fontWeight: '300',
    },
    questrialMedium: {
        fontFamily: 'Questrial',
        fontWeight: '400',
    },
    questrialThin: {
        fontFamily: 'Questrial',
        fontWeight: '100',
    },
    robotoRegular: {
        fontFamily: 'Roboto',
    },
    robotoBlack: {
        fontFamily: 'Roboto-Black',
    },
    robotoBold: {
        fontFamily: 'Roboto-Bold',
    },
    robotoLight: {
        fontFamily: 'Roboto-Light',
    },
    robotoMedium: {
        fontFamily: 'Roboto-Medium',
    },
    robotoThin: {
        fontFamily: 'Roboto-Thin',
    },

    baseTextStyles: (props: Models.ITextProps) => ({
        display: 'inline-block',
        color: ColorsPlatform.getColorsByType(props.color),

        textAlign: props.align ? util.getAlignHorizontalByType(props.align) : 'left',
        whiteSpace: util.getWhiteSpaceByType(props.whiteSpace),

        padding: 0,
        margin: 0,
    }),
})

export default Styles
