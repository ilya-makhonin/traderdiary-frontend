import {createUseStyles} from 'react-jss'
import { ColorsPlatform } from 'trader-diary-app'

import '../../../../../common/CommonStyles.css'

const Styles = createUseStyles({
    /** Base styles -START */
    default: {
        width: '100%',
        margin: 0,
        padding: 0,
    },

    defaultInput: {
        fontFamily: 'Roboto',
        fontSize: 18,
        letterSpacing: -0.64,
        width: '100%',
        border: 'none',
        outline: 'none',
        background: 'transparent',
        boxSizing: 'border-box',
        padding: 0,
        margin: 0,
        '-moz-appearance': 'textfield',

        '&::-webkit-inner-spin-button': {
            '-webkit-appearance': 'none',
        },
        '&::-webkit-outer-spin-button': {
            '-webkit-appearance': 'none',
        },

        '&::placeholder': {
            color: ColorsPlatform.getColorsByType('RegentGray'),
        },
    },
    /** Base styles -END */
})

export default Styles
