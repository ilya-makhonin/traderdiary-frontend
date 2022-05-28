import {createUseStyles} from 'react-jss'

import { ColorsPlatform } from 'trader-diary-app'

const Styles = createUseStyles({
    /** Base styles -START */
    default: {
        background: 'transparent',
        border: 'none',
        outline: 'none',
        padding: 0,
        margin: 0,
        cursor: 'pointer',
    },

    fullWidth: {
        width: 424,
        height: 62,
        borderRadius: 6,
        backgroundColor: ColorsPlatform.getColorsByType('Denim'),
        border: `1px solid ${ColorsPlatform.getColorsByType('Black')}`,
        boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
        outline: 'none',
        cursor: 'pointer',
    },

    fullWidthSlim: {
        width: 440,
        height: 40,
        borderRadius: 8,
        backgroundColor: ColorsPlatform.getColorsByType('Denim'),
        boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
        border: 'none',
        outline: 'none',
        cursor: 'pointer',
    },

    icon: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'transparent',
        border: 'none',
        outline: 'none',
        padding: 0,
        margin: 0,
        cursor: 'pointer',
    },

    roundIcon: {
        width: 33,
        height: 33,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#F9F9F9',
        borderRadius: '50%',
        border: 'none',
        outline: 'none',
        padding: 0,
        margin: 0,
        cursor: 'pointer',
    },

    logout: {
        background: 'transparent',
        display: 'flex',
        alignItems: 'center',
        border: 'none',
        outline: 'none',
        padding: 0,
        margin: 0,
        cursor: 'pointer',
    },

    iconLogout: {
        marginRight: 7,
    },

    success: {
        background: 'transparent',
        border: `1px solid ${ColorsPlatform.getColorsByType('Success')}`,
        borderRadius: 4,
        outline: 'none',
        padding: '16px 8px',
        margin: 0,
        cursor: 'pointer',
    }
    /** Base styles -END */
})

export default Styles
