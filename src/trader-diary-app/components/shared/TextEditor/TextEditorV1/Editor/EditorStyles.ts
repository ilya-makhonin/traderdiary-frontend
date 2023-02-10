import {createUseStyles} from 'react-jss'

const Styles = createUseStyles({
    'text-editor': {
        height: 'calc(100% - 206px)',
        backgroundColor: '#FFFFFF',
        borderRadius: 5,
        marginTop: 18,

        '& .DraftEditor-root, .DraftEditor-editorContainer, .public-DraftEditor-content': {
            cursor: 'text',
            height: '100%',
            minHeight: '100px',
        },

        '& .public-DraftEditor-content': {
            caretColor: '#000000',
            overflow: 'auto',
            boxSizing: 'border-box',
            padding: '15px',
        },

        //
    },
})

export default Styles
