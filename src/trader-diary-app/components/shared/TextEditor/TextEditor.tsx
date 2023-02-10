import React from 'react'

import TextEditor2 from './TextEditorV2/TextEditor'

import { Models } from 'trader-diary-models'
import * as Type from './type'

const TextEditor = (props: Models.ITextEditorProps): React.ReactElement => {
    let isDataParsible: boolean = true

    try {
        if (props.data) {
            JSON.parse(props.data)
        } else {
            isDataParsible = false
        }
    } catch (_) {
        isDataParsible = false
    }

    return (
        <TextEditor2
            type={'Default'}
            data={isDataParsible ? JSON.parse(props.data || '') : null}
            title={props.title}
            panelOptionList={props.panelOptionList}
            onChange={(contentState: Type.IEditorState) => {
                if (props.onChange) {
                    props.onChange(JSON.stringify(contentState))
                }
            }}
            onBlur={(contentState: Type.IEditorState | null) => {
                if (props.onBlur) {
                    props.onBlur(contentState
                        ? JSON.stringify(contentState)
                        : ''
                    )
                }
            }}
            onSave={(data: Type.ITextEditorData) => props.onSave(data)}
            onClose={() => props.onClose()}
        />
    )
}

export default TextEditor
