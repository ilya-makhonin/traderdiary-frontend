import * as React from 'react'

import Editor, { EditorProvider } from './Editor'
import Panel from './Panel'

import { Models } from 'trader-diary-models'

const TextEditor: React.FunctionComponent<Models.ITextEditorProps> =
    (props: Models.ITextEditorProps): React.ReactElement<Models.ITextEditorProps> => {
        if (props.type !== 'Default') {
            return <div />
        }

        return (
            <EditorProvider html={props.html}>
                <Panel onExport={props.onExport} />
                <Editor />
            </EditorProvider>
        )
}

export default TextEditor
