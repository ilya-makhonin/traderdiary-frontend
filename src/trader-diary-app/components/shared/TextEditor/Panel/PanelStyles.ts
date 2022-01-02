import {createUseStyles} from 'react-jss'

const Styles = createUseStyles({
    'tool-panel': {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        marginLeft: '-5px',
        marginRight: '-5px',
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
