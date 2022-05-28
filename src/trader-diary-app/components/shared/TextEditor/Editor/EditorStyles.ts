import {createUseStyles} from 'react-jss'

const Styles = createUseStyles({
    'text-editor': {
        backgroundColor: '#FFFFFF',
        borderRadius: 5,
        padding: '15px',
        marginTop: 22,

        '& .public-DraftEditor-content': {
            minHeight: '100px',
        },
    },
})

export default Styles
