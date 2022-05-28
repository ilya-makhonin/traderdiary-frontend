import {createUseStyles} from 'react-jss'

const Styles = createUseStyles({
    'tool-panel': {
        height: 56,
        backgroundColor: '#FFFFFF',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        borderRadius: 5,
    },

    'tool-panel__item': {
        flexShrink: 0,
        margin: '0 5px 10px',
    },

    'tool-panel__item_active': {
        color: 'red',
    },
})

export default Styles
