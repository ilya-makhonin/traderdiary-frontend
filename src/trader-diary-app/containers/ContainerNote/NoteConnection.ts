import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'
import { State } from 'trader-diary-app'

import * as ThunkNote from '../../redux/thunk/ThunkNote'

import * as ModelsNote from '../../models/ModelsNote'

interface IStateProps extends State.INoteState {
    test: string
}

export interface IDispatchProps {
    performInputNewNoteRow: ModelsNote.IPerformInputNewNoteRow,
    performInputFileListForUpload: ModelsNote.IPerformInputFileListForUpload,
    performInputUploadedFileList: ModelsNote.IPerformInputUploadedFile,
    performInputNoteRow: ModelsNote.IPerformInputNoteRow,
    performNoteTotalData: ModelsNote.IPerformNoteTotalData,
    performNoteTotalDataCreate: ModelsNote.IPerformNoteTotalDataCreate,
    performNoteTotalDataUpdate: ModelsNote.IPerformNoteTotalDataUpdate,
    performNoteTotalDataDelete: ModelsNote.IPerformNoteTotalDataDelete,
    callGetNoteList: ModelsNote.ICallGetNoteList,
    callPostNoteCreate: ModelsNote.ICallPostNoteCreate,
    callGetNoteItem: ModelsNote.ICallGetNoteItem,
    callPutNoteUpdate: ModelsNote.ICallPutNoteUpdate,
    callDeleteNoteDelete: ModelsNote.ICallDeleteNoteDelete,
    callGetFile: ModelsNote.ICallGetFile,
    callPostFileUpload: ModelsNote.ICallPostFileUpload,
    callPostFileListUpload: ModelsNote.ICallPostFileListUpload,
    callGetFileInfo: ModelsNote.ICallGetFileInfo,
    callPutFileUpdate: ModelsNote.ICallPutFileUpdate,
    callDeleteFileDelete: ModelsNote.ICallDeleteFileDelete,
    performContainerInit: ModelsNote.IPerformContainerInit,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    const noteState: State.INoteState = ThunkNote.getInstanceReducerState(state)

    return {
        /** Note own state - START */
        inputNewNoteRow: noteState.inputNewNoteRow,
        inputFileListForUpload: noteState.inputFileListForUpload,
        inputUploadedFileList: noteState.inputUploadedFileList,
        inputNoteRow: noteState.inputNoteRow,
        noteTotalData: noteState.noteTotalData,
        noteList: noteState.noteList,
        noteCreate: noteState.noteCreate,
        noteItem: noteState.noteItem,
        noteUpdate: noteState.noteUpdate,
        noteDelete: noteState.noteDelete,
        file: noteState.file,
        fileCreate: noteState.fileUpdate,
        fileListCreate: noteState.fileListCreate,
        fileInfo: noteState.fileInfo,
        fileUpdate: noteState.fileUpdate,
        fileDelete: noteState.fileDelete,
        /** Note own state - END */
        test: '',
    }
}

export const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        performInputNewNoteRow: (inputNewNoteRow: Models.INoteOnChangeNewRowData | null): void => {
            dispatch(ThunkNote.performInputNewNoteRow(inputNewNoteRow))
        },
        performInputFileListForUpload: (inputFileListForUpload: Models.IFileListForUpload | null): void => {
            dispatch(ThunkNote.performInputFileListForUpload(inputFileListForUpload))
        },
        performInputUploadedFileList: (inputUploadedFileList: Models.IUploadedFileListData | null): void => {
            dispatch(ThunkNote.performInputUploadedFileList(inputUploadedFileList))
        },
        performInputNoteRow: (newData: Models.INoteOnChangeData | null): void => {
            dispatch(ThunkNote.performInputNoteRow(newData))
        },
        performNoteTotalData: (newNoteTotalData: Service.INoteListResponse | null): void => {
            dispatch(ThunkNote.performNoteTotalData(newNoteTotalData))
        },
        performNoteTotalDataCreate: (newNoteTotalDataCreate: Service.INoteListResponseItem | null): void => {
            dispatch(ThunkNote.performNoteTotalDataCreate(newNoteTotalDataCreate))
        },
        performNoteTotalDataUpdate: (newNoteTotalDataUpdate: Service.INoteListResponseItem | null): void => {
            dispatch(ThunkNote.performNoteTotalDataUpdate(newNoteTotalDataUpdate))
        },
        performNoteTotalDataDelete: (newNoteTotalDataDelete: Service.INoteListResponseItem | null): void => {
            dispatch(ThunkNote.performNoteTotalDataDelete(newNoteTotalDataDelete))
        },
        callGetNoteList: (): void => {
            dispatch(ThunkNote.callGetNoteList())
        },
        callPostNoteCreate: (): void => {
            dispatch(ThunkNote.callPostNoteCreate())
        },
        callGetNoteItem: (): void => {
            dispatch(ThunkNote.callGetNoteItem())
        },
        callPutNoteUpdate: (): void => {
            dispatch(ThunkNote.callPutNoteUpdate())
        },
        callDeleteNoteDelete: (): void => {
            dispatch(ThunkNote.callDeleteNoteDelete())
        },
        callGetFile: (fileId: string): void => {
            dispatch(ThunkNote.callGetFile(fileId))
        },
        callPostFileUpload: (rowId: string, file: File): void => {
            dispatch(ThunkNote.callPostFileUpload(rowId, file))
        },
        callPostFileListUpload: (): void => {
            dispatch(ThunkNote.callPostFileListUpload())
        },
        callGetFileInfo: (): void => {
            dispatch(ThunkNote.callGetFileInfo())
        },
        callPutFileUpdate: (): void => {
            dispatch(ThunkNote.callPutFileUpdate())
        },
        callDeleteFileDelete: (rowId: string, fileId: string): void => {
            dispatch(ThunkNote.callDeleteFileDelete(rowId, fileId))
        },
        performContainerInit: (): void => {
            dispatch(ThunkNote.performContainerInit())
        },
    }
}
