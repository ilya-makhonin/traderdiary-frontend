import * as React from 'react'

import ButtonGroup from './ButtonGroup'
import Input from './Input'
import Panel from './Panel'
import Editor, {
    EditorProvider,
} from './Editor'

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
                    {
                        /*
                            <EditorProvider html={props.html} title={props.title}>
                                <Panel />
                                <Input />
                                <Editor />
                                <ButtonGroup
                                    onClickSave={props.onClickSave}
                                    onClickClose={props.onClickClose}
                                />
                            </EditorProvider>
                        */
                    }
            </div>
        )
}

export default TextEditor
