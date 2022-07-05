import {createUseStyles} from 'react-jss'

const Styles = createUseStyles({
    /** Base styles - START */
    container: {
        width: '100%',
        height: '100%',
        position: 'relative',
    },

    target: {
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
    },

    popover: {
        position: 'absolute',
        top: 'calc(100% + 10px)',
        right: '50%',
        transform: 'translate(50%, 0)',
        zIndex: 500,
    },

    layout: {
        width: '100vw',
        height: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 500,
    }
    /** Base styles - END */
})

export default Styles
