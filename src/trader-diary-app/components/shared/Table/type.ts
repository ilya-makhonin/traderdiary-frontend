export type NoteTabelType = (
    | 'Default'
)

export type NoteDataItem = {
    id: string,
    date: Date,
    noteText: string,
}

export type NoteProps = {
    type: NoteTabelType,
    dataList: Array<NoteDataItem>,
}

export type NoteRowProps = {
    isColor: boolean,
    date: Date,
    noteText: string,
}

export type InputType = (
    | 'Default'
)

export type InputEvent = (value: React.FocusEvent<HTMLInputElement>) => void

export type InputProps = {
    // TODO added types for diff inputs
    type: InputType,
    value: string,
    placeholder: string,
    onChange: (value: string) => void,
    onFocus: InputEvent,
    onBlur: InputEvent,
}
