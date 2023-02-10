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

        '&::placeholder': {
            color: ColorsPlatform.getColorsByType('RegentGray'),
        },
    },

    title: {
        width: '100%',
        height: '100%',
        padding: 0,
        margin: 0,
    },

    titleInput: {
        fontFamily: 'Roboto',
        fontSize: 18,
        width: '100%',
        height: '100%',
        border: '1px solid rgba(0, 65, 102, 0.7)',
        boxShadow: '0px 4px 4px rgba(0, 32, 51, 0.04), 0px 8px 24px rgba(0, 32, 51, 0.12)',
        borderRadius: 4,
        outline: 'none',
        backgroundColor: ColorsPlatform.getColorsByType('White'),
        boxSizing: 'border-box',
        padding: 10,
        margin: 0,

        '&::placeholder': {
            color: ColorsPlatform.getColorsByType('RegentGray'),
        },
    },
    /** Base styles -END */
})

export default Styles
