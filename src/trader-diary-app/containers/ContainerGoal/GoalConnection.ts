import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'
import { State } from 'trader-diary-app'

import * as ThunkGoal from '../../redux/thunk/ThunkGoal'
import * as ThunkAuthorization from '../../redux/thunk/ThunkAuthorization'

import * as ModelsGoal from '../../models/ModelsGoal'
import * as ModelsAuthorization from '../../models/ModelsAuthorization'

interface IStateProps extends State.IGoalState {
    test: string
}

export interface IDispatchProps {
    performInputNewGoalRow: ModelsGoal.IPerformInputNewGoalRow,
    performInputFileListForUpload: ModelsGoal.IPerformInputFileListForUpload,
    performInputUploadedFileList: ModelsGoal.IPerformInputUploadedFile,
    performInputGoalRow: ModelsGoal.IPerformInputGoalRow,
    performGoalTotalData: ModelsGoal.IPerformGoalTotalData,
    performGoalTotalDataCreate: ModelsGoal.IPerformGoalTotalDataCreate,
    performGoalTotalDataUpdate: ModelsGoal.IPerformGoalTotalDataUpdate,
    callGetGoalList: ModelsGoal.ICallGetGoalList,
    callPostGoalCreate: ModelsGoal.ICallPostGoalCreate,
    callGetGoalItem: ModelsGoal.ICallGetGoalItem,
    callPutGoalUpdate: ModelsGoal.ICallPutGoalUpdate,
    callDeleteGoalDelete: ModelsGoal.ICallDeleteGoalDelete,
    callGetFile: ModelsGoal.ICallGetFile,
    callPostFileUpload: ModelsGoal.ICallPostFileUpload,
    callPostFileListUpload: ModelsGoal.ICallPostFileListUpload,
    callGetFileInfo: ModelsGoal.ICallGetFileInfo,
    callPutFileUpdate: ModelsGoal.ICallPutFileUpdate,
    callDeleteFileDelete: ModelsGoal.ICallDeleteFileDelete,
    performContainerInit: ModelsGoal.IPerformContainerInit,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    const goalState: State.IGoalState = ThunkGoal.getInstanceReducerState(state)

    return {
        /** Goal own state - START */
        inputNewGoalRow: goalState.inputNewGoalRow,
        inputFileListForUpload: goalState.inputFileListForUpload,
        inputUploadedFileList: goalState.inputUploadedFileList,
        inputGoalRow: goalState.inputGoalRow,
        goalTotalData: goalState.goalTotalData,
        goalList: goalState.goalList,
        goalCreate: goalState.goalCreate,
        goalItem: goalState.goalItem,
        goalUpdate: goalState.goalUpdate,
        goalDelete: goalState.goalDelete,
        file: goalState.file,
        fileCreate: goalState.fileCreate,
        fileListCreate: goalState.fileListCreate,
        fileInfo: goalState.fileInfo,
        fileUpdate: goalState.fileUpdate,
        fileDelete: goalState.fileDelete,
        /** Goal own state - END */
        test: '',
    }
}

export const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        performInputNewGoalRow: (inputNewGoalRow: Models.IGoalOnChangeNewRowData | null): void => {
            dispatch(ThunkGoal.performInputNewGoalRow(inputNewGoalRow))
        },
        performInputFileListForUpload: (inputFileListForUpload: Models.IFileListForUpload | null): void => {
            dispatch(ThunkGoal.performInputFileListForUpload(inputFileListForUpload))
        },
        performInputUploadedFileList: (inputUploadedFileList: Models.IUploadedFileListData | null): void => {
            dispatch(ThunkGoal.performInputUploadedFileList(inputUploadedFileList))
        },
        performInputGoalRow: (inputGoalRow: Models.IGoalOnChangeData | null): void => {
            dispatch(ThunkGoal.performInputGoalRow(inputGoalRow))
        },
        performGoalTotalData: (newGoalTotalData: Service.IGoalListResponse | null): void => {
            dispatch(ThunkGoal.performGoalTotalData(newGoalTotalData))
        },
        performGoalTotalDataCreate: (newGoalTotalDataCreate: Service.IGoalListResponseItem | null): void => {
            dispatch(ThunkGoal.performGoalTotalDataCreate(newGoalTotalDataCreate))
        },
        performGoalTotalDataUpdate: (newGoalTotalDataUpdate: Service.IGoalListResponseItem | null): void => {
            dispatch(ThunkGoal.performGoalTotalDataUpdate(newGoalTotalDataUpdate))
        },
        callGetGoalList: (): void => {
            dispatch(ThunkGoal.callGetGoalList())
        },
        callPostGoalCreate: (): void => {
            dispatch(ThunkGoal.callPostGoalCreate())
        },
        callGetGoalItem: (): void => {
            dispatch(ThunkGoal.callGetGoalItem())
        },
        callPutGoalUpdate: (): void => {
            dispatch(ThunkGoal.callPutGoalUpdate())
        },
        callDeleteGoalDelete: (): void => {
            dispatch(ThunkGoal.callDeleteGoalDelete())
        },
        callGetFile: (fileId: string): void => {
            dispatch(ThunkGoal.callGetFile(fileId))
        },
        callPostFileUpload: (): void => {
            dispatch(ThunkGoal.callPostFileUpload())
        },
        callPostFileListUpload: (): void => {
            dispatch(ThunkGoal.callPostFileListUpload())
        },
        callGetFileInfo: (): void => {
            dispatch(ThunkGoal.callGetFileInfo())
        },
        callPutFileUpdate: (): void => {
            dispatch(ThunkGoal.callPutFileUpdate())
        },
        callDeleteFileDelete: (rowId: string, fileId: string): void => {
            dispatch(ThunkGoal.callDeleteFileDelete(rowId, fileId))
        },
        performContainerInit: (): void => {
            dispatch(ThunkGoal.performContainerInit())
        },
    }
}
