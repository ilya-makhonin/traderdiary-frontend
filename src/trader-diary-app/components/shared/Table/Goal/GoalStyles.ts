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
        height: 120,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: (props: IStylesProps) => (
            props.isColor
                ? ColorsPlatform.getColorsByType('LightCobalt')
                : ColorsPlatform.getColorsByType('White')
        ),
        boxSizing: 'border-box',
        paddingLeft: 24,
        paddingRight: 24,
    },

    cellStartDate: {
        width: '10%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
    },

    cellGoal: {
        width: '20%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
    },

    cellComment: {
        width: '32%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
    },

    cellFinishDate: {
        width: '10%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
    },

    cellOtherComment: {
        width: '28%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    /** Base styles -END */
})

export const GoalStyles = createUseStyles({
    /** Base styles -START */
    container: {
        width: '100%',
    },

    headerContainer: {
        width: '100%',
        height: 105,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: ColorsPlatform.getColorsByType('Denim'),
        boxSizing: 'border-box',
        paddingLeft: 24,
        paddingRight: 24,
    },

    headerStartDate: {
        width: '15%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
    },

    headerGoal: {
        width: '20%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
    },

    headerComment: {
        width: '25%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
    },

    headerFinishDate: {
        width: '10%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
    },

    headerOtherComment: {
        width: '30%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    /** Base styles -END */
})
