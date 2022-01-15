import {createUseStyles} from 'react-jss'

const Styles = createUseStyles({
    navigationContainer: {
        display: 'flex',
    },

    navigationList: {
        display: 'flex',
        alignItems: 'center',
    },

    navigationItem: {
        margin: '0 37px',
    },

    navigationListContainer: {
        width: '100%',
    },

    navigationListItem: {
        marginBottom: 32,
    },
})

export default Styles
