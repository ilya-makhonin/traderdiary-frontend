import {createUseStyles} from 'react-jss'

const Styles = createUseStyles({
    container: {
        width: 360,
        margin: 0,
        padding: 0,
    },

    dropzone: {
        border: '2px dashed rgba(0, 66, 105, 0.28)',
    },

    inputLabel: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: 45,
    },
})

export default Styles
