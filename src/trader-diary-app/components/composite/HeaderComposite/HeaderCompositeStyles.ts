import {createUseStyles} from 'react-jss'

import { ColorsPlatform } from 'trader-diary-app'

const Styles = createUseStyles({
    /** Base styles - START */
    container: {
        width: '100%',
        maxWidth: 1920,
        minWidth: 1500,
        height: 90,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: `1px solid ${ColorsPlatform.getColorsByType('FunBlue')}`,
        boxShadow: '0px 5px 4px rgba(0, 0, 0, 0.25)',
    },

    logo: {
        paddingLeft: 80,
    },

    sectionList: {
        display: 'flex',
        alignItems: 'center',
    },

    sectionItem: {
        margin: '0 37px',
    },

    rightControls: {
        display: 'flex',
        alignItems: 'center',
    },

    logout: {
        paddingRight: 60,
        marginLeft: 50,
    },
    /** Base styles - END */
})

export default Styles
