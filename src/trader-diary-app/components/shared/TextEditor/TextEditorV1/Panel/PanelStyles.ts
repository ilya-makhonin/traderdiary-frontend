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
        borderRadius: 8,
        padding: 8,
    },

    'tool-panel__item_active': {
        backgroundColor: '#F2F2F2',
    },
})

export default Styles
