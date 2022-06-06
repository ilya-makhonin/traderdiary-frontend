import {createUseStyles} from 'react-jss'
import { ColorsPlatform } from 'trader-diary-app'

const Styles = createUseStyles({
    /** Base styles - START */
    container: {
        width: '100%',
        maxWidth: 1920,
    },

    header: {
        width: '100%',
        height: 105,
        display: 'flex',
        alignItems: 'center',
        backgroundColor: ColorsPlatform.getColorsByType('Denim'),
    },

    headerDate: {
        width: '8%',
        boxSizing: 'border-box',
        paddingLeft: 20,
    },

    headerTitle: {
        width: '68%',
        boxSizing: 'border-box',
        paddingLeft: 50,
    },

    headerPeriod: {
        width: '14%',
    },

    body: {
        width: '100%',
    },

    bodyRow: {
        width: '100%',
        height: 84,
    },

    bodyRowInner: {
        width: '100%',
        height: 84,
        display: 'flex',
        alignItems: 'center',
    },

    bodyRowDate: {
        width: '8%',
        boxSizing: 'border-box',
        paddingLeft: 40,
    },

    bodyRowTitle: {
        width: '68%',
        boxSizing: 'border-box',
        paddingLeft: 50,
    },

    bodyRowPeriod: {
        width: '14%',
    },

    bodyRowButton: {
        width: '10%',
        display: 'flex',
        justifyContent: 'flex-end',
        boxSizing: 'border-box',
        paddingRight: 30,
    },
    /** Base styles - END */
})

export default Styles
