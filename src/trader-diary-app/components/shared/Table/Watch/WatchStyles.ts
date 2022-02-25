import {createUseStyles} from 'react-jss'
import { ColorsPlatform } from 'trader-diary-app'

import '../../../../common/CommonStyles.css'

interface IStylesProps {
    isColor: boolean
}

export const WatchRowStyles = createUseStyles({
    /** Base styles -START */
    rowContainer: {
        width: '100%',
        height: 162,
        display: 'flex',
        justifyContent: 'space-between',
        backgroundColor: (props: IStylesProps) => (
            props.isColor
                ? ColorsPlatform.getColorsByType('LightCobalt')
                : ColorsPlatform.getColorsByType('White')
        ),
        boxSizing: 'border-box',
        paddingLeft: 24,
        paddingRight: 24,
    },

    cellDate: {
        width: '15%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
    },

    cellTiker: {
        width: '15%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
    },

    cellComment: {
        width: '35%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
    },

    cellFile: {
        width: '35%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
    },
    /** Base styles -END */
})

export const WatchStyles = createUseStyles({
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

    headerDate: {
        width: '15%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
    },

    headerTiker: {
        width: '15%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
    },

    headerComment: {
        width: '35%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
    },

    headerFile: {
        width: '35%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
    },
    /** Base styles -END */
})
