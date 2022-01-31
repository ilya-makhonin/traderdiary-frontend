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
    /** Base styles -END */
})

export default Styles
