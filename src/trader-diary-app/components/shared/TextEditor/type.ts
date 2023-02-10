import { RawDraftContentState as IEditorState } from 'draft-js'

type TextEditorType = (
    | 'Default'
)

type TextEditorPanelType = (
    | 'Inline'
    | 'BlockType'
    | 'FontSize'
    | 'FontFamily'
    | 'List'
    | 'TextAlign'
    | 'ColorPicker'
    | 'Link'
    | 'Embedded'
    | 'Emoji'
    | 'Image'
    | 'Remove'
    | 'History'
)

interface ITextEditorData {
    title: string,
    text: string,
}

interface ITextEditorProps {
    type: TextEditorType,
    data: IEditorState | null,
    title: string | null,
    panelOptionList: TextEditorPanelType[] | null,
    onChange?: (contentState: IEditorState) => void,
    onBlur?: (contentState: IEditorState | null) => void,
    onSave: (data: ITextEditorData) => void,
    onClose: () => void,
}

export {
    TextEditorType,
    TextEditorPanelType,
    ITextEditorProps,
    IEditorState,
    ITextEditorData,
}
