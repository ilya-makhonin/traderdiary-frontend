import {createUseStyles} from 'react-jss'

const Styles = createUseStyles({
    /** Base styles -START */
    'chart': {
        position: 'relative',
        height: '440px',
        width: '440px',
    },
    'chartSegment': {
        height: '440px',
        width: '440px',
        position: 'absolute',
        filter: 'drop-shadow( 3px 3px 5px rgba(0, 0, 0, .3));'
    },
    'legend': {},
    'legendRow': {}
    /** Base styles -END */
})

export default Styles
