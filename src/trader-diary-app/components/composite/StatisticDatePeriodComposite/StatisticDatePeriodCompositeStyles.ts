import {createUseStyles} from 'react-jss'
import { ColorsPlatform } from 'trader-diary-app'

const Styles = createUseStyles({
    /** Base styles -START */
    container: {
        width: 400,
        height: 428,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: ColorsPlatform.getColorsByType('White'),
        border: '1px solid rgba(0, 65, 102, 0.2)',
        boxShadow: '0px 4px 4px rgba(0, 32, 51, 0.04), 0px 8px 24px rgba(0, 32, 51, 0.12)',
        borderRadius: 4,
        boxSizing: 'border-box',
        padding: 16,
    },

    buttonRow: {
        display: 'flex',
        justifyContent: 'space-between',
    },
    /** Base styles -END */
})

export default Styles
