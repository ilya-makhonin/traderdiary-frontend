import {createUseStyles} from 'react-jss'

const Styles = createUseStyles({
    'text-editor': {
        border: '1px solid black',
        padding: '15px',

        '& .public-DraftEditor-content': {
            minHeight: '100px',
        },
    },
})

export default Styles
