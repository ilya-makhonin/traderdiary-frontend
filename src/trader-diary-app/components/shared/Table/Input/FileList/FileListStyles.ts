import {createUseStyles} from 'react-jss'
import { ColorsPlatform } from 'trader-diary-app'

import '../../../../../common/CommonStyles.css'

const Styles = createUseStyles({
    /** Base styles -START */
    container: {
        width: '100%',
        height: '100%',
        display: 'flex',
        overflow: 'hidden',
        alignItems: 'center',
    },

    fileList: {
        width: '90%',
    },

    fileItem: {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        marginBottom: 12,

        '&:hover *': {
            display: 'block',
        },
    },

    fileName: {
        width: '80%',
        marginLeft: 15,
        cursor: 'pointer',

        '&:hover > *': {
            color: `${ColorsPlatform.getColorsByType('Denim')} !important`,
        },
    },

    fileDelite: {
        display: 'none',
    },
    /** Base styles -END */
})

export default Styles
