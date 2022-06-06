import {createUseStyles} from 'react-jss'
import { ColorsPlatform } from 'trader-diary-app'

const Styles = createUseStyles({
    /** Base styles - START */
    container: {
        width: 565,
        height: 188,
        backgroundColor: ColorsPlatform.getColorsByType('White'),
        border: '1px solid rgba(0, 65, 102, 0.2)',
        boxShadow: '0px 4px 4px rgba(0, 32, 51, 0.04), 0px 8px 24px rgba(0, 32, 51, 0.12)',
        borderRadius: 4,
    },

    buttonClose: {
        height: 56,
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        boxSizing: 'border-box',
        paddingRight: 16,
    },

    title: {
        height: 72,
        boxSizing: 'border-box',
        paddingLeft: 22,
        paddingRight: 50,
    },

    buttonConfirm: {
        boxSizing: 'border-box',
        paddingLeft: 22,
        paddingBottom: 20,
    },
    /** Base styles - END */
})

export default Styles
