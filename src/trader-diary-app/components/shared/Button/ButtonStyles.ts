import {createUseStyles} from 'react-jss'

import { ColorsPlatform } from 'trader-diary-app'

const Styles = createUseStyles({
    /** Base styles -START */
    default: {
        background: 'transparent',
        border: 'none',
        outline: 'none',
        padding: 0,
        margin: 0,
    },

    fullWidth: {
        width: 424,
        height: 62,
        borderRadius: 6,
        backgroundColor: ColorsPlatform.getColorsByType('Denim'),
        border: `1px solid ${ColorsPlatform.getColorsByType('Black')}`,
        outline: 'none',
    },

    fullWidthSlim: {
        width: 440,
        height: 40,
        borderRadius: 8,
        backgroundColor: ColorsPlatform.getColorsByType('Denim'),
        border: 'none',
        outline: 'none',
    },

    icon: {
        background: 'transparent',
        border: 'none',
        outline: 'none',
        padding: 0,
        margin: 0,
    },
    /** Base styles -END */
})

export default Styles
