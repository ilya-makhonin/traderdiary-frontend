import * as React from 'react'

import Editor, { EditorProvider } from './Editor'
import Panel from './Panel'

import { Models } from 'trader-diary-models'

import TextEditorStyles from './TextEditorStyles'

const TextEditor: React.FunctionComponent<Models.ITextEditorProps> =
    (props: Models.ITextEditorProps): React.ReactElement<Models.ITextEditorProps> => {
        if (props.type !== 'Default') {
            return <div />
        }

        const classes = TextEditorStyles()

        return (
            <div className={classes.container}>
                <EditorProvider html={props.html}>
                    <Panel onExport={props.onExport} />
                    <Editor />
                </EditorProvider>
            </div>
        )
}

export default TextEditor
