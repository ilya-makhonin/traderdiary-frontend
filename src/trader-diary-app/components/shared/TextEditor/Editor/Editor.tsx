import * as React from 'react'
import { Editor, DraftInlineStyle, ContentBlock } from 'draft-js'

import {
    BLOCK_RENDER_MAP,
    CUSTOM_STYLE_MAP,
} from './config'

import { useEditorApi } from './context'

import EditorStyles from './EditorStyles'

const TextEditor: React.FC = () => {
    const editorApi = useEditorApi()
    const classes = EditorStyles()

    return (
        <div className={classes['text-editor']}>
            <Editor
                // placeholder={'Введите ваш текст'}
                editorState={editorApi.state}
                onChange={editorApi.onChange}
                blockRenderMap={BLOCK_RENDER_MAP}
                customStyleMap={CUSTOM_STYLE_MAP}
                handleKeyCommand={editorApi.handleKeyCommand}
                keyBindingFn={editorApi.handlerKeyBinding}

                onFocus={(e: React.SyntheticEvent) => null}
                onBlur={(e: React.SyntheticEvent) => null}
            />
        </div>
    )
}

export default TextEditor
