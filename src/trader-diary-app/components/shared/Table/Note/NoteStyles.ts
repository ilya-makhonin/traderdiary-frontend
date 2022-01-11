import {createUseStyles} from 'react-jss'
import { ColorsPlatform } from 'trader-diary-app'

import '../../../../common/CommonStyles.css'

interface IStylesProps {
    isColor: boolean
}

const Styles = createUseStyles({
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
        fontFamily: 'Roboto',
        fontSize: 18,
        letterSpacing: -0.64,
        width: 92,
        opacity: 1.0,
        paddingLeft: 24,
    },

    noteCell: {
        width: 'calc(100% - 200px)',
        maxWidth: 1300,
        marginLeft: 42,
        cursor: 'pointer',
    },
    /** Base styles -END */
})

export default Styles
