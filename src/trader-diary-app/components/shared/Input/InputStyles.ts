import {createUseStyles} from 'react-jss'
import { ColorsPlatform } from 'trader-diary-app'

import '../../../common/CommonStyles.css'

const Styles = createUseStyles({
    /** Base styles -START */
    default: {
        display: 'flex',
        flexDirection: 'column',
        margin: 0,
        padding: 0,
    },
    defaultInput: {
        fontFamily: 'Roboto',
        fontSize: 14,
        width: 424,
        height: 62,
        borderRadius: 6,
        border: `1px solid ${ColorsPlatform.getColorsByType('RegentGray')}`,
        boxSizing: 'border-box',
        padding: '0 30px',
        marginTop: 16,
    },
    defaultError: {},

    login: {
        display: 'flex',
        flexDirection: 'column',
        margin: 0,
        padding: 0,
    },
    loginInput: {
        fontFamily: 'Roboto',
        fontSize: 14,
        width: 424,
        height: 62,
        borderRadius: 6,
        border: `1px solid ${ColorsPlatform.getColorsByType('RegentGray')}`,
        boxSizing: 'border-box',
        padding: '0 30px',
        marginTop: 16,
    },
    loginError: {},

    password: {
        display: 'flex',
        flexDirection: 'column',
        margin: 0,
        padding: 0,
    },
    passwordInputContainer: {
        position: 'relative',
        width: 426,
        height: 64,
        marginTop: 16,
    },
    passwordInput: {
        fontFamily: 'Roboto',
        fontSize: 14,
        width: 424,
        height: 62,
        borderRadius: 6,
        border: `1px solid ${ColorsPlatform.getColorsByType('RegentGray')}`,
        boxSizing: 'border-box',
        padding: '0 30px',
    },
    passwordError: {},
    passwordShowButton: {
        position: 'absolute',
        fontFamily: 'Roboto',
        fontSize: 14,
        top: 4,
        right: 30,
        padding: '20px 0'
    },

    number: {
        display: 'flex',
        flexDirection: 'column',
        margin: 0,
        padding: 0,
    },
    numberInput: {},
    numberError: {},

    phone: {},
    phoneInput: {},
    phoneError: {},

    email: {},
    emailInput: {},
    emailError: {},
    /** Base styles -END */
})

export default Styles
