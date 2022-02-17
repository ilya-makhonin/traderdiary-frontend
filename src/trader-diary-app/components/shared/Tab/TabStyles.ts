import {createUseStyles} from 'react-jss'

const Styles = createUseStyles({
    container: {
        height: 48,
        display: 'inline-flex',
        border: '1px solid #0091FF',
        boxSizing: 'border-box',
        borderRadius: 4,
    },

    containerItem: {
        minWidth: 70,
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        borderRight: '1px solid #000000',
        cursor: 'pointer',

        '&:last-child': {
            border: 'none',
        },
    },
})

export default Styles
