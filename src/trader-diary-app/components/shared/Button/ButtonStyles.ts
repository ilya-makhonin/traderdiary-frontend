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
        boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
        outline: 'none',
    },

    fullWidthSlim: {
        width: 440,
        height: 40,
        borderRadius: 8,
        backgroundColor: ColorsPlatform.getColorsByType('Denim'),
        boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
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
