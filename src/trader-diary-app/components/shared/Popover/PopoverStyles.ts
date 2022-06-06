import {createUseStyles} from 'react-jss'

const Styles = createUseStyles({
    /** Base styles - START */
    container: {
        position: 'relative',
    },

    target: {},

    popover: {
        position: 'absolute',
        top: 'calc(100% + 10px)',
        right: '50%',
        transform: 'translate(50%, 0)',
        zIndex: 500,
    },
    /** Base styles - END */
})

export default Styles
