export type NoteTabelType = (
    | 'Default'
)

export type NoteDataItem = {
    id: string,
    date: Date,
    noteText: string,
}

export type NewRowData = {
    id: string,
    date: Date,
    text: string,
    fileList: File[],
    isNewRow: boolean,
}

export type NoteProps = {
    type: NoteTabelType,
    dataList: Array<NoteDataItem>,
    isDataLoading: boolean,
    onChange: (data: NewRowData) => void,
    getNewData: () => void,
}

export type NoteRowProps = {
    id: string,
    isColor: boolean,
    date: Date,
    noteText: string,
    onChange: (data: NewRowData) => void,
}

export type EmptyNoteRowProps = {
    isColor: boolean,
    onChange: (data: NewRowData) => void,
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

export type GoalRowData = {
    id: string,
    date: Date,
    goal: string,
    goalName: string,
    endDate: Date,
    otherComment: string,
    isNewRow: boolean,
}

export type GoalProps = {
    type: GoalTabelType,
    dataList: Array<GoalDataItem>,
    isDataLoading: boolean,
    onChange: (data: GoalRowData) => void,
    getNewData: () => void,
}

export type GoalRowProps = {
    isColor: boolean,
    date: Date,
    goalText: string,
    comment: string,
    finishDate: Date,
    otherComment: string,
    onChange: (data: GoalRowData) => void,
}

export type EmptyGoalRowProps = {
    isColor: boolean,
    onChange: (data: GoalRowData) => void,
}

export type WatchTabelType = (
    | 'Default'
)

export type WatchDataItem = {
    id: string,
    date: Date,
    tiker: string,
    comment: string,
    fileList: FileList | null,
}

export type WatchProps = {
    type: WatchTabelType,
    dataList: Array<WatchDataItem>,
}

export type WatchRowProps = {
    isColor: boolean,
    date: Date,
    tiker: string,
    comment: string,
    fileList: FileList | null,
}

export type BillTabelType = (
    | 'Default'
)

export type BillDataItem = {
    id: string,
    tiker: string,
    dateBuy: Date,
    countBuy: number,
    costBuy: number,
    currency: string,
    tax: string,
    dateSell: Date,
    countSell: number,
    costSell: number,
    isShort: boolean,
    comment: string,
}

export type BillProps = {
    type: BillTabelType,
    dataList: Array<BillDataItem>,
}

export type BillRowProps = {
    isColor: boolean,
    tiker: string,
    dateBuy: Date,
    countBuy: number,
    costBuy: number,
    currency: string,
    tax: string,
    dateSell: Date,
    countSell: number,
    costSell: number,
    isShort: boolean,
    comment: string,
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

export type TextAreaType = (
    | 'Default'
)

export type TextAreaEvent = (value: React.ChangeEvent<HTMLTextAreaElement>) => void

export type TextAreaProps = {
    // TODO added types for diff inputs
    type: TextAreaType,
    value: string,
    placeholder: string,
    onSave: (value: string) => void,
    onFocus: TextAreaEvent,
    onBlur: TextAreaEvent,
}

export type InputDateType = (
    | 'Default'
)

export type InputDateProps = {
    type: InputDateType,
    isEnabled: boolean,
    selectedDate: Date | null,
    onChange: (newDate: Date | null) => void,
}
