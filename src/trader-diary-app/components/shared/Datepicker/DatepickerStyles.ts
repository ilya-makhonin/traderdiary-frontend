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

    periodContainer: {
        width: 352,
        display: 'flex',
        justifyContent: 'space-between',
    },

    periodWrapper: {
        maxWidth: 152,
        maxheight: 50,
        position: 'relative',

        '& .react-datepicker__header--custom': {
            backgroundColor: '#FFFFFF',
            border: 'none',
            padding: 0,
        },

        '& .react-datepicker__day-name': {
            color: 'rgba(0, 32, 51, 0.3)',
        },

        '& .react-datepicker-popper': {
            inset: 'auto !important',
            transform: 'none !important',
        },

        '& .react-datepicker': {
            border: 'none',
            boxShadow: '0px 4px 4px rgba(0, 32, 51, 0.04), 0px 8px 24px rgba(0, 32, 51, 0.12)',
        },
    },

    periodIcon: {
        position: 'absolute',
        right: 10,
        top: 10,
        zIndex: 500,
    },

    period: {
        fontFamily: 'Roboto',
        fontSize: 16,
        letterSpacing: -0.64,
        maxWidth: 152,
        height: 50,
        background: 'transparent',
        border: `1px solid rgba(0, 66, 105, 0.28)`,
        borderRadius: 4,
        outline: 'none',
        boxSizing: 'border-box',
        padding: '9px 0 9px 12px',
        margin: 0,

        '&:focus': {
            border: `1px solid #0091FF`,
        },
    },

    periodWithCalendarContainer: {
        width: 368,
        display: 'flex',
    },

    periodWithCalendarWrapper: {
        maxWidth: '50%',
        maxheight: 40,
        position: 'relative',

        '& .react-datepicker__header--custom': {
            backgroundColor: '#FFFFFF',
            border: 'none',
            padding: 0,
        },

        '& .react-datepicker__day-name': {
            color: 'rgba(0, 32, 51, 0.3)',
        },

        '& .react-datepicker-popper': {
            inset: 'auto !important',
            transform: 'none !important',
            paddingTop: 0,
        },
    },

    periodWithCalendarIcon: {
        position: 'absolute',
        right: 10,
        top: 12,
        zIndex: 999,
    },

    periodWithCalendarOuterContainer: {
        width: 368,
        height: 300,
        display: 'flex',
        justifyContent: 'center',
        boxSizing: 'border-box',
        border: '1px solid rgba(0, 66, 105, 0.28)',
        borderRadius: 4,
    },

    periodWithCalendarInnerContainer: {
        fontFamily: 'Roboto',
        fontWeight: 400,
        fontSize: 14,
        backgroundColor: '#FFFFFF',
        color: '#002033',
        display: 'inline-block',
        position: 'relative',
    },

    periodWithCalendar: {
        fontFamily: 'Roboto',
        fontSize: 16,
        letterSpacing: -0.64,
        width: 184,
        maxWidth: 184,
        height: 40,
        background: 'transparent',
        border: `1px solid rgba(0, 66, 105, 0.28)`,
        borderRadius: 4,
        outline: 'none',
        boxSizing: 'border-box',
        padding: '9px 0 9px 12px',
        margin: 0,

        '&:focus': {
            border: `1px solid #0091FF`,
        },
    },

    periodWithCalendarPosition: {
        '& .react-datepicker-popper': {
            left: '-184px !important',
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
    }
    /** Base styles -END */
})

export default Styles
