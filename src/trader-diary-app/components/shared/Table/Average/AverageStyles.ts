import {createUseStyles} from 'react-jss'
import { ColorsPlatform } from 'trader-diary-app'

import '../../../../common/CommonStyles.css'

interface IStylesProps {
    isColor: boolean
}

export const AverageRowStyles = createUseStyles({
    /** Base styles -START */
    rowContainer: {
        width: '100%',
        minHeight: 84,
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

    cellInDate: {
        width: '12%',
        boxSizing: 'border-box',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
    },

    cellInCount: {
        width: '12%',
        boxSizing: 'border-box',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
    },

    cellInPrice: {
        width: '12%',
        boxSizing: 'border-box',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
    },

    cellInSum: {
        width: '14%',
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
    },

    cellOutDate: {
        width: '12%',
        boxSizing: 'border-box',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
    },

    cellOutCount: {
        width: '12%',
        boxSizing: 'border-box',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
    },

    cellOutPrice: {
        width: '12%',
        boxSizing: 'border-box',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
    },

    cellOutSum: {
        width: '14%',
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
    },
    /** Base styles -END */
})

export const AverageStyles = createUseStyles({
    /** Base styles -START */
    container: {
        width: '100%',
        height: '100%',
        maxWidth: 862,
        maxHeight: 428,
        position: 'relative',
        background: ColorsPlatform.getColorsByType('White'),
    },

    headerContainer: {
        width: '100%',
        height: 104,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: ColorsPlatform.getColorsByType('Denim'),
        boxSizing: 'border-box',
        paddingLeft: 20,
        paddingRight: 20,
    },

    headerInDate: {
        width: '12%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        boxSizing: 'border-box',
    },

    headerInCount: {
        width: '12%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        boxSizing: 'border-box',
    },

    headerInPrice: {
        width: '12%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        boxSizing: 'border-box',
    },

    headerInSum: {
        width: '14%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        boxSizing: 'border-box',
    },

    headerOutDate: {
        width: '12%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        boxSizing: 'border-box',
    },

    headerOutCount: {
        width: '12%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        boxSizing: 'border-box',
    },

    headerOutPrice: {
        width: '12%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        boxSizing: 'border-box',
    },

    headerOutSum: {
        width: '14%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        boxSizing: 'border-box',
    },

    bodyContainer: {
        height: 'calc(100% - 105px)',
        overflow: 'auto',
    },
    /** Base styles -END */
})
