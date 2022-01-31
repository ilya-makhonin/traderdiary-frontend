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

export type LibraryTabelType = (
    | 'Default'
)

export type LibraryDataItem = {
    id: string,
    author: string,
    title: string,
    isRead: boolean,
}

export type LibraryProps = {
    type: LibraryTabelType,
    dataList: Array<LibraryDataItem>,
}

export type LibraryRowProps = {
    isColor: boolean,
    author: string,
    title: string,
    isRead: boolean,
}

export type GoalTabelType = (
    | 'Default'
)

export type GoalDataItem = {
    id: string,
    date: Date,
    goalText: string,
    comment: string,
    finishDate: Date,
    otherComment: string,
}

export type GoalProps = {
    type: GoalTabelType,
    dataList: Array<GoalDataItem>,
}

export type GoalRowProps = {
    isColor: boolean,
    date: Date,
    goalText: string,
    comment: string,
    finishDate: Date,
    otherComment: string,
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
