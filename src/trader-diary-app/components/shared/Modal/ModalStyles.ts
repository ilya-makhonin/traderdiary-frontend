import {createUseStyles} from 'react-jss'

const Styles = createUseStyles({
    /** Base styles - START */
    container: {
        width: '100vw',
        height: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 500,
        cursor: 'default',
    },

    containerVisible: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },

    containerInvisible: {
        display: 'none',
    },

    default: {
        backgroundColor: 'transparent',
    },

    glass: {
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
    },

    dark: {
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
    },
    /** Base styles - END */
})

export default Styles
