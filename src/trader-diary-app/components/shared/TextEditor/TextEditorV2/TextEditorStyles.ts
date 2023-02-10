import withStyles from 'react-jss'

const Styles = withStyles({
    container: {
        width: '100%',
        height: '100%',
        minHeight: 450,
        background: 'transparent',
        borderRadius: 5,
        boxSizing: 'border-box',
    },

    wrapper: {
        height: '100%',
        maxHeight: 350,
    },

    toolbar: {
        border: 'none',
        borderRadius: 8,
    },

    editor: {
        height: 'calc(100% - 52px)',
        cursor: 'text',
        background: '#FFFFFF',
        borderRadius: 8,
    },
})

export default Styles
