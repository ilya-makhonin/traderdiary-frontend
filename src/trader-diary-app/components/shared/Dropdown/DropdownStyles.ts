import {createUseStyles} from 'react-jss'
import { ColorsPlatform } from 'trader-diary-app'

import '../../../common/CommonStyles.css'

const Styles = createUseStyles({
    /** Base styles -START */
    container: {
        width: 316,
        height: 50,
    },

    select: {
        fontFamily: 'Roboto',
        fontStyle: 'normal',
        fontWeight: 'normal',
        fontSize: 16,
        color: '#696F79',
        width: '100%',
        height: '100%',
        border: '1px solid #8692A6',
        outline: 'none',
        borderRadius: 6,
        boxSizing: 'border-box',
        paddingLeft: 15,
        paddingRight: 15,
    }
    /** Base styles -END */
})

export default Styles
