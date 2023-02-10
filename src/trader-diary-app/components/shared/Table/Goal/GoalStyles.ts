import {createUseStyles} from 'react-jss'
import { ColorsPlatform } from 'trader-diary-app'

import '../../../../common/CommonStyles.css'

interface IStylesProps {
    isColor: boolean
}

export const GoalRowStyles = createUseStyles({
    /** Base styles -START */
    rowContainer: {
        width: '100%',
        minHeight: 120,
        display: 'flex',
        justifyContent: 'space-between',
        backgroundColor: (props: IStylesProps) => (
            props.isColor
                ? ColorsPlatform.getColorsByType('LightCobalt')
                : ColorsPlatform.getColorsByType('White')
        ),
        boxSizing: 'border-box',
        paddingTop: 8,
        paddingBottom: 8,
        paddingLeft: 20,
        paddingRight: 20,
    },

    cellStartDate: {
        width: '10%',
        display: 'flex',
        alignItems: 'center',
        boxSizing: 'border-box',
        paddingLeft: 0,
        paddingRight: 8,
    },

    cellGoal: {
        width: '20%',
        boxSizing: 'border-box',
        cursor: 'pointer',
        paddingLeft: 8,
        paddingRight: 8,
    },

    cellComment: {
        width: '30%',
        boxSizing: 'border-box',
        cursor: 'pointer',
        paddingLeft: 8,
        paddingRight: 16,
    },

    cellFinishDate: {
        width: '15%',
        display: 'flex',
        alignItems: 'center',
        boxSizing: 'border-box',
        cursor: 'pointer',
        paddingLeft: 8,
        paddingRight: 8,
    },

    cellOtherComment: {
        width: '22%',
        display: 'flex',
        alignItems: 'center',
        boxSizing: 'border-box',
        cursor: 'pointer',
        paddingLeft: 8,
        paddingRight: 0,
    },

    closeCell: {
        width: '3%',
        display: 'flex',
        alignItems: 'center',
        boxSizing: 'border-box',
        cursor: 'pointer',
        paddingLeft: 8,
        paddingRight: 0,
    },
    /** Base styles -END */
})

export const GoalStyles = createUseStyles({
    /** Base styles -START */
    container: {
        width: '100%',
        height: 'calc(100vh - 297px)',
        position: 'relative',
    },

    headerContainer: {
        width: '100%',
        height: 105,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: ColorsPlatform.getColorsByType('Denim'),
        boxSizing: 'border-box',
        paddingLeft: 20,
        paddingRight: 20,
    },

    headerStartDate: {
        width: '10%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        boxSizing: 'border-box',
        paddingLeft: 0,
        paddingRight: 8,
    },

    headerGoal: {
        width: '20%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        boxSizing: 'border-box',
        paddingLeft: 8,
        paddingRight: 8,
    },

    headerComment: {
        width: '30%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        boxSizing: 'border-box',
        paddingLeft: 8,
        paddingRight: 8,
    },

    headerFinishDate: {
        width: '15%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        boxSizing: 'border-box',
        paddingLeft: 8,
        paddingRight: 8,
    },

    headerOtherComment: {
        width: '25%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        boxSizing: 'border-box',
        paddingLeft: 8,
        paddingRight: 0,
    },

    bodyContainer: {
        height: 'calc(100% - 105px)',
        overflow: 'auto',
    },
    /** Base styles -END */
})
