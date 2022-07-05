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

    mainGoal: {
        width: '100%',
        height: 54,
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
        border: `3px solid ${ColorsPlatform.getColorsByType('RegentGray')}`,
        borderRadius: 9,
        margin: 0,
        padding: 0,
    },
    mainGoalInput: {
        fontFamily: 'Roboto',
        fontSize: 16,
        width: '100%',
        height: 48,
        borderRadius: 6,
        border: `1px solid ${ColorsPlatform.getColorsByType('Black')}`,
        boxSizing: 'border-box',
        padding: '0 30px',
        outline: 'none',
    },
    mainGoalError: {},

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

    textarea: {
        maxWidth: 400,
        width: '100%',
        height: '100%',
        maxHeight: 200,
        padding: 0,
        margin: 0,
    },
    textareaInput: {
        fontFamily: 'Roboto',
        fontSize: 14,
        maxWidth: 405,
        width: '100%',
        height: '100%',
        maxHeight: 110,
        borderRadius: 0,
        border: 'none',
        outline: 'none',
        backgroundColor: 'transparent',
        boxSizing: 'border-box',
        resize: 'none',
        padding: 0,
        margin: 0,

        '&:focus': {
            border: `1px solid ${ColorsPlatform.getColorsByType('Cobalt')}`,
            borderRadius: 6,
            paddingLeft: 6,
        },
    },

    percent: {
        display: 'flex',
        flexDirection: 'column',
        margin: 0,
        padding: 0,
    },
    percentInput: {
        fontFamily: 'Roboto',
        fontSize: 14,
        textAlign: 'right',
        width: 165,
        height: 48,
        borderRadius: 4,
        border: `1px solid #0091FF`,
        boxSizing: 'border-box',
        padding: '0 12px',
    },
    percentError: {},

    textEditor: {
        width: '100%',
        position: 'relative',
        margin: 0,
        padding: 0,
    },
    textEditorInput: {
        fontFamily: 'Roboto',
        fontSize: 14,
        textAlign: 'center',
        width: '100%',
        height: 56,
        borderRadius: 6,
        border: 'none',
        outline: 'none',
        boxSizing: 'border-box',
        padding: '0 30px',
    },
    textEditorError: {
        position: 'absolute',
        fontFamily: 'Roboto',
        fontSize: 14,
        color: ColorsPlatform.getColorsByType('Red'),
        top: '50%',
        right: 30,
        transform: 'translate(0, -50%)',
        zIndex: 999,
    },
    /** Base styles -END */
})

export default Styles
