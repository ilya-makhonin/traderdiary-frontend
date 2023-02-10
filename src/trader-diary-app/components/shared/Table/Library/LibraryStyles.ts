import {createUseStyles} from 'react-jss'
import { ColorsPlatform } from 'trader-diary-app'

import '../../../../common/CommonStyles.css'

interface IStylesProps {
    isColor: boolean
}

export const LibraryRowStyles = createUseStyles({
    /** Base styles -START */
    rowContainer: {
        width: '100%',
        height: 74,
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

    rowLeftPart: {
        width: 'calc(100% - 115px)',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
    },

    bookCell: {
        width: '50%',
        cursor: 'pointer',
        paddingLeft: -6,
    },

    authorCell: {
        width: '50%',
        cursor: 'pointer',
    },

    readCell: {
        width: 87,
        display: 'flex',
        justifyContent: 'center',
    },

    closeCell: {
        width: 28,
        display: 'flex',
        justifyContent: 'center',
    }
    /** Base styles -END */
})

export const LibraryStyles = createUseStyles({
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
        paddingLeft: 24,
        paddingRight: 24,
    },

    headerLeftPart: {
        width: 'calc(100% - 115px)',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
    },

    headerBook: {
        width: '50%',
    },

    headerAuthor: {
        width: 150,
    },

    headerRead: {
        width: 115,
    },

    bodyContainer: {
        height: 'calc(100% - 105px)',
        overflow: 'auto',
    },
    /** Base styles -END */
})
