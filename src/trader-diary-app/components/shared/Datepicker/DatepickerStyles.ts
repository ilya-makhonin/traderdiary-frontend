import {createUseStyles} from 'react-jss'
import { ColorsPlatform } from 'trader-diary-app'

import '../../../common/CommonStyles.css'

const Styles = createUseStyles({
    /** Base styles -START */
    container: {
        '& .react-datepicker__triangle': {
            display: 'none !important',
        },
    },

    default: {
        fontFamily: 'Roboto',
        fontSize: 14,
        letterSpacing: -0.64,
        background: 'transparent',
        border: `1px solid transparent`,
        borderRadius: 0,
        outline: 'none',
        boxSizing: 'border-box',
        padding: 0,
        margin: 0,

        '&:focus': {
            border: `1px solid ${ColorsPlatform.getColorsByType('Cobalt')}`,
            borderRadius: 5,
        },
    },

    periodContainer: {
        width: 352,
        display: 'flex',
        justifyContent: 'space-between',
    },

    periodWrapper: {
        maxWidth: 152,
        maxheight: 50,
        overflow: 'hidden',
    },

    period: {
        fontFamily: 'Roboto',
        fontSize: 16,
        letterSpacing: -0.64,
        maxWidth: 152,
        height: 50,
        background: 'transparent',
        border: `1px solid rgba(0, 66, 105, 0.28)`,
        borderRadius: 4,
        outline: 'none',
        boxSizing: 'border-box',
        padding: '9px 0 9px 12px',
        margin: 0,

        '&:focus': {
            border: `1px solid #0091FF`,
        },
    },
    /** Base styles -END */
})

export default Styles
