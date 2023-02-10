import {createUseStyles} from 'react-jss'
import { ColorsPlatform } from 'trader-diary-app'

import '../../../../common/CommonStyles.css'

interface IStylesProps {
    isColor: boolean
}

export const NoteRowStyles = createUseStyles({
    /** Base styles -START */
    rowContainer: {
        width: '100%',
        height: 74,
        display: 'flex',
        alignItems: 'center',
        backgroundColor: (props: IStylesProps) => (
            props.isColor
                ? ColorsPlatform.getColorsByType('LightCobalt')
                : ColorsPlatform.getColorsByType('White')
        ),
    },

    dateCell: {
        width: 120,
        textAlign: 'center',
        paddingLeft: 10,
    },

    noteCell: {
        width: 'calc(100% - 228px)',
        maxWidth: 1600,
        paddingLeft: 50,
        cursor: 'pointer',
    },
    closeCell: {
        width: 28,
        textAlign: 'center',
        paddingLeft: 10,
    },
    /** Base styles -END */
})

export const NoteStyles = createUseStyles({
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
        alignItems: 'center',
        backgroundColor: ColorsPlatform.getColorsByType('Denim'),
    },

    headerDate: {
        width: 120,
        paddingLeft: 10,
    },

    headerTitle: {
        paddingLeft: 50,
    },

    bodyContainer: {
        height: 'calc(100% - 105px)',
        overflow: 'auto',
    },
    /** Base styles -END */
})
