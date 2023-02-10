import {createUseStyles} from 'react-jss'
import { ColorsPlatform } from 'trader-diary-app'

import '../../../../../common/CommonStyles.css'

const Styles = createUseStyles({
    /** Base styles -START */
    periodWrapper: {
        width: '100%',
        height: 50,
        position: 'relative',

        '& .react-datepicker__header--custom': {
            backgroundColor: '#FFFFFF',
            border: 'none',
            padding: 0,
        },

        '& .react-datepicker__day-name': {
            color: 'rgba(0, 32, 51, 0.3)',
        },

        '& .react-datepicker': {
            border: 'none',
            boxShadow: '0px 4px 4px rgba(0, 32, 51, 0.04), 0px 8px 24px rgba(0, 32, 51, 0.12)',
        },
    },

    period: {
        fontFamily: 'Roboto',
        fontSize: 18,
        letterSpacing: -0.64,
        maxWidth: 152,
        width: '100%',
        height: 50,
        background: 'transparent',
        border: '1px solid transparent',
        borderRadius: 4,
        outline: 'none',
        boxSizing: 'border-box',
        padding: '9px 0 9px 0',
        margin: 0,
        caretColor: 'transparent',
        cursor: 'pointer',

        '&::placeholder': {
            color: ColorsPlatform.getColorsByType('RegentGray'),
        },
    },

    headerCalendar: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 20,
        paddingBottom: 12,
    },

    headerCalendarButton: {
        width: 40,
        height: 40,
    },
    /** Base styles -END */
})

export default Styles
