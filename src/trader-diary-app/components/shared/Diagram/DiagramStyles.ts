import {createUseStyles} from 'react-jss'
import '../../../common/CommonStyles.css'

const Styles = createUseStyles({
    /** Base styles -START */
    diagram: {
        display: 'flex',
        alignItems: 'center',
    },
    chart: {
        position: 'relative',
        height: '440px',
        width: '440px',
        marginRight: '170px',
    },
    chartSegment: {
        height: '440px',
        width: '440px',
        position: 'absolute',
        filter: 'drop-shadow(3px 3px 5px rgba(0, 0, 0, .3))',
    },
    legend: {
        display: 'inline-block',
    },
    legendRow: {
        display: 'flex',
        alignItems: 'center',
    },
    legendSquare: {
        width: '20px',
        height: '20px',
        marginRight: '20px',
    }
    /** Base styles -END */
})

export const defaultLabelStyle = {
    fontFamily: 'Roboto',
    fontSize: '3px',
    fill: 'white',
}

export default Styles
