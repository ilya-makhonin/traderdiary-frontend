import {createUseStyles} from 'react-jss'
import { ColorsPlatform } from 'trader-diary-app'

import '../../../../common/CommonStyles.css'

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

        '&:focus': {
            border: `1px solid ${ColorsPlatform.getColorsByType('Cobalt')}`,
            borderRadius: 5,
            paddingLeft: 6,
        },
    },
    /** Base styles -END */
})

export default Styles
