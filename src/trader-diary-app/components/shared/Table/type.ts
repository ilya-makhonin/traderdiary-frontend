export type FileItem = {
    id: string,
    name: string | null,
}

export type FileDeleteItem = {
    rowId: string,
    fileId: string,
}

export type NoteTabelType = (
    | 'Default'
)

export type NoteDataItem = {
    id: string,
    date: Date,
    title: string,
    comment: string,
    fileInfoList: FileItem[] | null,
}

export type NewRowData = {
    id: string,
    date: Date,
    title: string,
    comment: string,
    fileList: FileItem[],
    isNewRow: boolean,
    isDeleteRow: boolean,
}

export type NewNewRowData = {
    title: string,
    comment: string,
    fileList: File[],
}

export type NoteProps = {
    type: NoteTabelType,
    dataList: Array<NoteDataItem>,
    isDataLoading: boolean,
    onChange: (data: NewRowData) => void,
    onNewRowChange: (data: NewNewRowData) => void,
    onFileLoad: (rowId: string, fileList: File[]) => void,
    onGetFile: (fileId: string) => void
    onFileDelete: (rowId: string, fileId: string) => void,
    getNewData: () => void,
}

export type NoteRowProps = {
    id: string,
    isColor: boolean,
    date: Date,
    title: string,
    comment: string,
    fileList: FileItem[] | null,
    onChange: (data: NewRowData) => void,
    onFileLoad: (rowId: string, fileList: File[]) => void,
    onGetFile: (fileId: string) => void
    onFileDelete: (rowId: string, fileId: string) => void,
}

export type EmptyNoteRowProps = {
    onChange: (data: NewNewRowData) => void,
}

export type AverageTabelType = (
    | 'Default'
)

export type AverageDataItem = {
    id: string,
    amount: number,
    inPrice: number | null,
    inDate: Date | null,
    outPrice: number | null,
    outDate: Date | null,
    inSum: number | null,
    outSum: number | null,
}

export type AverageRowData = {
    id: string,
    amount: number,
    inPrice: number | null,
    inDate: Date | null,
    outPrice: number | null,
    outDate: Date | null,
    isNewRow: boolean,
}

export type AverageNewRowData = {
    amount: number,
    inPrice: number | null,
    inDate: Date | null,
    outPrice: number | null,
    outDate: Date | null,
}

export type AverageProps = {
    type: AverageTabelType,
    dataList: Array<AverageDataItem>,
    isDataLoading: boolean,
    centFix: BillTabelCentFixType,
    onChange: (data: AverageRowData) => void,
    onNewRowChange: (data: AverageNewRowData) => void,
}

export type AverageRowProps = {
    id: string,
    isColor: boolean,
    amount: number,
    inPrice: number | null,
    inDate: Date | null,
    outPrice: number | null,
    outDate: Date | null,
    inSum: number | null,
    outSum: number | null,
    centFix: BillTabelCentFixType,
    onChange: (data: AverageRowData) => void,
}

export type EmptyAverageRowProps = {
    onChange: (data: AverageNewRowData) => void,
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

export type LibraryRowData = {
    id: string,
    author: string,
    book: string,
    isRead: boolean,
    isNewRow: boolean,
    isDeleteRow: boolean,
}

export type LibraryProps = {
    type: LibraryTabelType,
    dataList: Array<LibraryDataItem>,
    isDataLoading: boolean,
    onChange: (data: LibraryRowData) => void,
    getNewData: () => void,
}

export type LibraryRowProps = {
    id: string,
    isColor: boolean,
    author: string,
    title: string,
    isRead: boolean,
    onChange: (data: LibraryRowData) => void,
}

export type EmptyLibraryRowProps = {
    onChange: (data: LibraryRowData) => void,
}

export type GoalTabelType = (
    | 'Default'
)

export type GoalDataItem = {
    id: string,
    startDate: Date,
    title: string,
    text: string,
    comment: string,
    commentTitle: string,
    endDate: Date,
    fileInfoList: FileItem[] | null,
}

export type GoalRowData = {
    id: string,
    startDate: Date,
    title: string,
    text: string,
    comment: string,
    commentTitle: string,
    endDate: Date,
    fileList: FileItem[],
    isNewRow: boolean,
    isDeleteRow: boolean,
}

export type GoalNewRowData = {
    title: string,
    text: string,
    comment: string,
    commentTitle: string,
    endDate: Date,
    fileList: File[],
}

export type GoalProps = {
    type: GoalTabelType,
    dataList: Array<GoalDataItem>,
    isDataLoading: boolean,
    onChange: (data: GoalRowData) => void,
    onNewRowChange: (date: GoalNewRowData) => void,
    onFileLoad: (rowId: string, fileList: File[]) => void,
    onGetFile: (fileId: string) => void
    onFileDelete: (rowId: string, fileId: string) => void,
    getNewData: () => void,
}

export type GoalRowProps = {
    isColor: boolean,
    id: string,
    startDate: Date,
    title: string,
    text: string,
    comment: string,
    commentTitle: string,
    endDate: Date,
    fileInfoList: FileItem[] | null,
    onChange: (data: GoalRowData) => void,
    onFileLoad: (rowId: string, fileList: File[]) => void,
    onGetFile: (fileId: string) => void
    onFileDelete: (rowId: string, fileId: string) => void,
}

export type EmptyGoalRowProps = {
    onChange: (data: GoalNewRowData) => void,
}

export type WatchTabelType = (
    | 'Default'
)

export type WatchDataItem = {
    id: string,
    date: Date,
    tiker: string,
    commentTitle: string,
    comment: string,
    fileInfoList: FileItem[] | null,
}

export type WatchRowData = {
    id: string,
    tiker: string,
    commentTitle: string,
    comment: string,
    fileList: FileItem[],
    isNewRow: boolean,
    isDeleteRow: boolean,
}

export type WatchNewRowData = {
    tiker: string,
    commentTitle: string,
    comment: string,
    fileList: File[],
}

export type WatchProps = {
    type: WatchTabelType,
    dataList: Array<WatchDataItem>,
    isDataLoading: boolean,
    onChange: (data: WatchRowData) => void,
    onNewRowChange: (date: WatchNewRowData) => void,
    onFileLoad: (rowId: string, fileList: File[]) => void,
    onGetFile: (fileId: string) => void
    onFileDelete: (rowId: string, fileId: string) => void,
    getNewData: () => void,
}

export type WatchRowProps = {
    isColor: boolean,
    id: string,
    date: Date,
    tiker: string,
    commentTitle: string,
    comment: string,
    fileList: FileItem[] | null,
    onChange: (data: WatchRowData) => void,
    onFileLoad: (rowId: string, fileList: File[]) => void,
    onGetFile: (fileId: string) => void
    onFileDelete: (rowId: string, fileId: string) => void,
}

export type EmptyWatchRowProps = {
    onChange: (data: WatchNewRowData) => void,
}

export type BillTabelType = (
    | 'Default'
)

export type BillTabelCentFixType = (
    | 'Zero'
    | 'One'
    | 'Two'
)

export type BillDataExchangeItem = {
    id: string,
    amount: number,
    inPrice: number | null,
    inDate: Date | null,
    outPrice: number | null,
    outDate: Date | null,
    inSum: number | null,
    outSum: number | null,
}

export type BillDataItem = {
    id: string,
    date: Date | null,
    ticker: string,
    currency: string,
    isShort: boolean,
    leverage: number,
    comment: string,
    commentTitle: string,
    inDate: Date | null,
    outDate: Date | null,
    result: number,
    percent: number,
    amount: number,
    inAmount: number,
    outAmount: number,
    inPrice: number,
    outPrice: number,
    inSum: number,
    outSum: number,
    fee: number,
    fileInfoList: FileItem[] | null,
    exchangeList: BillDataExchangeItem[] | null,
}

export type BillRowData = {
    id: string,
    ticker: string,
    currency: string,
    isShort: boolean,
    leverage: number,
    comment: string,
    commentTitle: string,
    date: Date,
    fileList: FileItem[],
    exchangeList: BillNewRowExchangeData[],
    isNewRow: boolean,
    isDeleteRow?: boolean,
}

export type BillNewRowExchangeData = {
    amount: number,
    inPrice: number | null,
    inDate: Date | null,
    outPrice: number | null,
    outDate: Date | null,
}

export type BillNewRowData = {
    ticker: string,
    currency: string,
    isShort: boolean,
    leverage: number,
    comment: string,
    commentTitle: string,
    date: Date,
    exchangeList: BillNewRowExchangeData[],
    fileList: File[],
}

export type BillProps = {
    type: BillTabelType,
    dataList: Array<BillDataItem>,
    isDataLoading: boolean,
    centFix: BillTabelCentFixType,
    onChange: (data: BillRowData) => void,
    onNewRowChange: (data: BillNewRowData) => void,
    onFileLoad: (rowId: string, fileList: File[]) => void,
    onModalExchange: (rowId: string, exchangeList: BillDataExchangeItem[] | null) => void,
    onGetFile: (fileId: string) => void,
    onFileDelete: (rowId: string, fileId: string) => void,
    getNewData: () => void,
}

export type BillRowProps = {
    id: string,
    isColor: boolean,
    date: Date | null,
    ticker: string,
    currency: string,
    isShort: boolean,
    leverage: number,
    comment: string,
    commentTitle: string,
    inDate: Date | null,
    outDate: Date | null,
    result: number,
    percent: number,
    amount: number,
    inAmount: number,
    outAmount: number,
    inPrice: number,
    outPrice: number,
    inSum: number,
    outSum: number,
    fee: number,
    fileList: FileItem[] | null,
    exchangeList: BillDataExchangeItem[] | null,
    centFix: BillTabelCentFixType,
    onChange: (data: BillRowData) => void,
    onModalExchange: (rowId: string, exchangeList: BillDataExchangeItem[] | null) => void,
    onFileLoad: (rowId: string, fileList: File[]) => void,
    onGetFile: (fileId: string) => void,
    onFileDelete: (rowId: string, fileId: string) => void,
}

export type EmptyBillRowProps = {
    centFix: BillTabelCentFixType,
    onChange: (data: BillNewRowData) => void,
}

export type BillArchiveTabelType = (
    | 'Default'
)

export type BillArchiveDataExchangeItem = {
    id: string,
    amount: number,
    inPrice: number | null,
    inDate: Date | null,
    outPrice: number | null,
    outDate: Date | null,
    inSum: number | null,
    outSum: number | null,
}

export type BillArchiveDataItem = {
    id: string,
    date: Date,
    ticker: string,
    currency: string,
    isShort: boolean,
    leverage: number,
    comment: string,
    commentTitle: string,
    inDate: Date,
    outDate: Date,
    result: number,
    percent: number,
    amount: number,
    inAmount: number,
    outAmount: number,
    inPrice: number,
    outPrice: number,
    inSum: number,
    outSum: number,
    fee: number,
    fileInfoList: FileItem[] | null,
    exchangeList: BillArchiveDataExchangeItem[] | null,
}

export type BillArchiveProps = {
    type: BillArchiveTabelType,
    dataList: Array<BillArchiveDataItem>,
    isDataLoading: boolean,
    onGetExchange: (exchangeList: BillArchiveDataExchangeItem[] | null) => void,
}

export type BillArchiveRowProps = {
    id: string,
    isColor: boolean,
    date: Date,
    ticker: string,
    currency: string,
    isShort: boolean,
    leverage: number,
    comment: string,
    commentTitle: string,
    inDate: Date,
    outDate: Date,
    result: number,
    percent: number,
    amount: number,
    inAmount: number,
    outAmount: number,
    inPrice: number,
    outPrice: number,
    inSum: number,
    outSum: number,
    fee: number,
    fileList: FileItem[] | null,
    exchangeList: BillArchiveDataExchangeItem[] | null,
    onGetExchange: (exchangeList: BillArchiveDataExchangeItem[] | null) => void,
}

export type AverageArchiveTabelType = (
    | 'Default'
)

export type AverageArchiveDataItem = {
    id: string,
    amount: number,
    inPrice: number | null,
    inDate: Date | null,
    outPrice: number | null,
    outDate: Date | null,
    inSum: number | null,
    outSum: number | null,
}

export type AverageArchiveProps = {
    type: AverageArchiveTabelType,
    dataList: Array<AverageArchiveDataItem>,
    isDataLoading: boolean,
}

export type AverageArchiveRowProps = {
    id: string,
    isColor: boolean,
    amount: number,
    inPrice: number | null,
    inDate: Date | null,
    outPrice: number | null,
    outDate: Date | null,
    inSum: number | null,
    outSum: number | null,
}

export type InputType = (
    | 'Default'
    | 'Title'
)

export type InputEvent = (value: React.FocusEvent<HTMLInputElement>) => void

export type InputProps = {
    // TODO added types for diff inputs
    type: InputType,
    value: string,
    placeholder: string,
    maxLength?: number,
    isFocus?: boolean,
    onChange: (value: string) => void,
    onFocus: InputEvent,
    onBlur: InputEvent,
}

export type InputNumberType = (
    | 'Default'
)

export type InputNumberEvent = (value: React.FocusEvent<HTMLInputElement>) => void

export type InputNumberProps = {
    // TODO added types for diff inputs
    type: InputNumberType,
    value: string,
    placeholder: string,
    maxLength?: number,
    isFocus?: boolean,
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
    isFocus?: boolean,
    onSave: (value: string) => void,
    onFocus: TextAreaEvent,
    onBlur: TextAreaEvent,
}

export type InputDateType = (
    | 'Default'
)

export type InputDatePositionType = (
    | 'Top'
    | 'Bottom'
    | 'Left'
    | 'Right'
)

export type InputDateProps = {
    type: InputDateType,
    isEnabled: boolean,
    selectedDate: Date | null,
    onChange: (newDate: Date | null) => void,
    positionType?: InputDatePositionType,
}

export type FileListType = (
    | 'Default'
)

export type FileListProps = {
    type: FileListType,
    fileList: FileItem[] | null,
    onLoad: () => void,
    onDelite: (fileId: string) => void,
    onGetFile?: (fileId: string) => void
}
