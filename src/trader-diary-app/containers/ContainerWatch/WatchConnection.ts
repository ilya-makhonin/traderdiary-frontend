import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

import { State } from 'trader-diary-app'

import * as ThunkWatch from '../../redux/thunk/ThunkWatch'

import * as ModelsWatch from '../../models/ModelsWatch'

interface IStateProps extends State.IWatchState {
    test: string
}

export interface IDispatchProps {
    performInputNewWatchRow: ModelsWatch.IPerformInputNewWatchRow,
    performInputFileListForUpload: ModelsWatch.IPerformInputFileListForUpload,
    performInputUploadedFileList: ModelsWatch.IPerformInputUploadedFile,
    performInputWatchRow: ModelsWatch.IPerformInputWatchRow,
    performWatchTotalData: ModelsWatch.IPerformWatchTotalData,
    performWatchTotalDataCreate: ModelsWatch.IPerformWatchTotalDataCreate,
    performWatchTotalDataUpdate: ModelsWatch.IPerformWatchTotalDataUpdate,
    performWatchTotalDataDelete: ModelsWatch.IPerformWatchTotalDataDelete,
    callGetWatchList: ModelsWatch.ICallGetWatchList,
    callPostWatchCreate: ModelsWatch.ICallPostWatchCreate,
    callGetWatchItem: ModelsWatch.ICallGetWatchItem,
    callPutWatchUpdate: ModelsWatch.ICallPutWatchUpdate,
    callDeleteWatchDelete: ModelsWatch.ICallDeleteWatchDelete,
    callGetFile: ModelsWatch.ICallGetFile,
    callPostFileUpload: ModelsWatch.ICallPostFileUpload,
    callPostFileListUpload: ModelsWatch.ICallPostFileListUpload,
    callGetFileInfo: ModelsWatch.ICallGetFileInfo,
    callPutFileUpdate: ModelsWatch.ICallPutFileUpdate,
    callDeleteFileDelete: ModelsWatch.ICallDeleteFileDelete,
    performContainerInit: ModelsWatch.IPerformContainerInit,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    const watchState: State.IWatchState = ThunkWatch.getInstanceReducerState(state)

    return {
        /** Watch own state - START */
        inputNewWatchRow: watchState.inputNewWatchRow,
        inputFileListForUpload: watchState.inputFileListForUpload,
        inputUploadedFileList: watchState.inputUploadedFileList,
        inputWatchRow: watchState.inputWatchRow,
        watchTotalData: watchState.watchTotalData,
        watchList: watchState.watchList,
        watchCreate: watchState.watchCreate,
        watchItem: watchState.watchItem,
        watchUpdate: watchState.watchUpdate,
        watchDelete: watchState.watchDelete,
        file: watchState.file,
        fileCreate: watchState.fileCreate,
        fileListCreate: watchState.fileListCreate,
        fileInfo: watchState.fileInfo,
        fileUpdate: watchState.fileUpdate,
        fileDelete: watchState.fileDelete,
        /** Watch own state - END */
        test: '',
    }
}

export const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        performInputNewWatchRow: (inputNewWatchRow: Models.IWatchOnChangeNewRowData | null): void => {
            dispatch(ThunkWatch.performInputNewWatchRow(inputNewWatchRow))
        },
        performInputFileListForUpload: (inputFileListForUpload: Models.IFileListForUpload | null): void => {
            dispatch(ThunkWatch.performInputFileListForUpload(inputFileListForUpload))
        },
        performInputUploadedFileList: (inputUploadedFileList: Models.IUploadedFileListData | null): void => {
            dispatch(ThunkWatch.performInputUploadedFileList(inputUploadedFileList))
        },
        performInputWatchRow: (inputWatchRow: Models.IWatchOnChangeData | null): void => {
            dispatch(ThunkWatch.performInputWatchRow(inputWatchRow))
        },
        performWatchTotalData: (newWatchTotalData: Service.IWatchListResponse | null): void => {
            dispatch(ThunkWatch.performWatchTotalData(newWatchTotalData))
        },
        performWatchTotalDataCreate: (newWatchTotalDataCreate: Service.IWatchListResponseItem | null): void => {
            dispatch(ThunkWatch.performWatchTotalDataCreate(newWatchTotalDataCreate))
        },
        performWatchTotalDataUpdate: (newWatchTotalDataUpdate: Service.IWatchListResponseItem | null): void => {
            dispatch(ThunkWatch.performWatchTotalDataUpdate(newWatchTotalDataUpdate))
        },
        performWatchTotalDataDelete: (newWatchTotalDataDelete: Service.IWatchListResponseItem | null): void => {
            dispatch(ThunkWatch.performWatchTotalDataDelete(newWatchTotalDataDelete))
        },
        callGetWatchList: (): void => {
            dispatch(ThunkWatch.callGetWatchList())
        },
        callPostWatchCreate: (): void => {
            dispatch(ThunkWatch.callPostWatchCreate())
        },
        callGetWatchItem: (): void => {
            dispatch(ThunkWatch.callGetWatchItem())
        },
        callPutWatchUpdate: (): void => {
            dispatch(ThunkWatch.callPutWatchUpdate())
        },
        callDeleteWatchDelete: (): void => {
            dispatch(ThunkWatch.callDeleteWatchDelete())
        },
        callGetFile: (fileId: string): void => {
            dispatch(ThunkWatch.callGetFile(fileId))
        },
        callPostFileUpload: (): void => {
            dispatch(ThunkWatch.callPostFileUpload())
        },
        callPostFileListUpload: (): void => {
            dispatch(ThunkWatch.callPostFileListUpload())
        },
        callGetFileInfo: (): void => {
            dispatch(ThunkWatch.callGetFileInfo())
        },
        callPutFileUpdate: (): void => {
            dispatch(ThunkWatch.callPutFileUpdate())
        },
        callDeleteFileDelete: (rowId: string, fileId: string): void => {
            dispatch(ThunkWatch.callDeleteFileDelete(rowId, fileId))
        },
        performContainerInit: (): void => {
            dispatch(ThunkWatch.performContainerInit())
        },
    }
}
