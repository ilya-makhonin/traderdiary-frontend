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

    navigationListItemBase: {
        display: 'flex',
        alignItems: 'center',
        height: 33,

        '&:hover > *': {
            display: 'block',
        },
    },

    navigationListItem: {
        marginBottom: 32,
    },

    navigationListItemLast: {
        marginBottom: 10,
    },

    navigationListItemEdit: {
        display: 'none',
        marginLeft: 20,
    },

    navigationListItemInput: {
        width: 250,
        marginBottom: 11,
    },

    statisticContainer: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
    },

    statisticItem: {
        height: 26,
        marginBottom: 30,
        cursor: 'pointer'
    },
})

export default Styles
