import {createUseStyles} from 'react-jss'

const Styles = createUseStyles({
    /** Base styles - START */
    container: {
        width: '100%',
        maxWidth: 1920,
        minWidth: 1500,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 140,
        paddingBottom: 60,
    },

    title: {
        display: 'flex',
        alignItems: 'center',
    },

    description: {
        marginTop: 10,
    },

    rightContent: {
        width: 34,
        height: 34,
        marginLeft: 10,
        cursor: 'pointer',
    },
    /** Base styles - END */
})

export default Styles
