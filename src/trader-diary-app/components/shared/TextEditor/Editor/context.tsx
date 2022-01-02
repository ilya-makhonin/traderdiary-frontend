import * as React from 'react'
import { EditorApi, useEditor } from './useEditor'

export type EditorProviderProps = {
    children: React.ReactNode
    html?: string
}

const EditorContext = React.createContext<EditorApi | undefined>(undefined)

export const useEditorApi = (): EditorApi => {
    const context = React.useContext(EditorContext)
    if (context === undefined) {
        throw new Error('useEditorApi must be used within TextEditorProvider')
    }

    return context
}

export const EditorProvider: React.FC<EditorProviderProps> = (props: EditorProviderProps): React.ReactElement<EditorProviderProps> => {
    const editorApi = useEditor(props.html)

    return (
        <EditorContext.Provider value={editorApi}>
            { props.children }
        </EditorContext.Provider>
    )
}
