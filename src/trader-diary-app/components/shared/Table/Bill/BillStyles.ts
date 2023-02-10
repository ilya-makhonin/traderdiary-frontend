import {createUseStyles} from 'react-jss'
import { ColorsPlatform } from 'trader-diary-app'

import '../../../../common/CommonStyles.css'

interface IStylesProps {
    isColor: boolean
}

export const BillRowStyles = createUseStyles({
    /** Base styles -START */
    rowContainer: {
        width: '100%',
        height: 84,
        position: 'relative',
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

    cellSmall: {
        width: '6.6%',
        height: '100%',
        display: 'flex',
        // justifyContent: 'center',
        alignItems: 'center',
        cursor: 'pointer',
    },

    cellBig: {
        width: '7.6%',
        height: '100%',
        display: 'flex',
        // justifyContent: 'center',
        alignItems: 'center',
        cursor: 'pointer',
    },

    cellClose: {
        position: 'absolute',
        top: 30,
        right: 6,
    }
    /** Base styles -END */
})

export const BillStyles = createUseStyles({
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

    headerSmallCell: {
        width: '6.6%',
        height: '100%',
        display: 'flex',
        // justifyContent: 'center',
        alignItems: 'center',
    },

    headerBigCell: {
        width: '7.6%',
        height: '100%',
        display: 'flex',
        // justifyContent: 'center',
        alignItems: 'center',
    },

    bodyContainer: {
        height: 'calc(100% - 105px)',
        overflow: 'auto',
    },
    /** Base styles -END */
})
