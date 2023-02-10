import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'
import { Schemes } from 'trader-diary-schemes'
import { State } from 'trader-diary-app'

import * as ThunkMain from '../../redux/thunk/ThunkMain'
import * as ThunkBill from '../../redux/thunk/ThunkBill'
import * as ThunkSettings from '../../redux/thunk/ThunkSettings'

import * as ModelsBill from '../../models/ModelsBill'

interface IStateProps extends State.IBillState {
    centFix: Enums.CentFixType
}

export interface IDispatchProps {
    performInputNewPositionRow: ModelsBill.IPerformInputNewPositionRow,
    performInputFileListForUpload: ModelsBill.IPerformInputFileListForUpload,
    performInputUploadedFileList: ModelsBill.IPerformInputUploadedFile,
    performInputPositionRow: ModelsBill.IPerformInputPositionRow,

    performInputNewExchangeRow: ModelsBill.IPerformInputNewExchangeRow,
    performInputExchangeRow: ModelsBill.IPerformInputExchangeRow,

    performPositionTotalData: ModelsBill.IPerformPositionTotalData,
    performPositionTotalDataCreate: ModelsBill.IPerformPositionTotalDataCreate,
    performPositionTotalDataUpdate: ModelsBill.IPerformPositionTotalDataUpdate,
    performPositionTotalDataDelete: ModelsBill.IPerformPositionTotalDataDelete,

    performExchangeTotalData: ModelsBill.IPerformExchangeTotalData,
    performExchangeTotalDataReset: ModelsBill.IPerformExchangeTotalDataReset,
    performExchangeTotalDataCreate: ModelsBill.IPerformExchangeTotalDataCreate,
    performExchangeTotalDataUpdate: ModelsBill.IPerformExchangeTotalDataUpdate,

    callPostExchangeCreate: ModelsBill.ICallPostExchangeCreate,
    callGetExchangeItem: ModelsBill.ICallGetExchangeItem,
    callPutExchangeUpdate: ModelsBill.ICallPutExchangeUpdate,
    callDeleteExchangeDelete: ModelsBill.ICallDeleteExchangeDelete,

    callGetPositionList: ModelsBill.ICallGetPositionList,
    callPostPositionCreate: ModelsBill.ICallPostPositionCreate,
    callGetPositionItem: ModelsBill.ICallGetPositionItem,
    callPutPositionUpdate: ModelsBill.ICallPutPositionUpdate,
    callDeletePositionDelete: ModelsBill.ICallDeletePositionDelete,

    callGetFile: ModelsBill.ICallGetFile,
    callPostFileUpload: ModelsBill.ICallPostFileUpload,
    callPostFileListUpload: ModelsBill.ICallPostFileListUpload,
    callGetFileInfo: ModelsBill.ICallGetFileInfo,
    callPutFileUpdate: ModelsBill.ICallPutFileUpdate,
    callDeleteFileDelete: ModelsBill.ICallDeleteFileDelete,

    performInputModalExchange: ModelsBill.IPerformInputModalExchange,
    performInputModalOn: ModelsBill.IPerformInputModalOn,
    performInputModalOff: ModelsBill.IPerformInputModalOff,
    performInputEmptyExchangeList: ModelsBill.IPerformInputEmptyExchangeList,

    performContainerInit: ModelsBill.IPerformContainerInit,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    const billState: State.IBillState = ThunkBill.getInstanceReducerState(state)
    const mainState: State.IMainState = ThunkMain.getInstanceReducerState(state)
    const settingsState: State.ISettingsState = ThunkSettings.getInstanceReducerState(state)

    return {
        /** Bill own state - START */
        inputNewPositionRow: billState.inputNewPositionRow,
        inputFileListForUpload: billState.inputFileListForUpload,
        inputUploadedFileList: billState.inputUploadedFileList,
        inputPositionRow: billState.inputPositionRow,

        inputNewExchangeRow: billState.inputNewExchangeRow,
        inputExchangeRow: billState.inputExchangeRow,

        positionTotalData: billState.positionTotalData,
        exchangeTotalData: billState.exchangeTotalData,

        exchangeCreate: billState.exchangeCreate,
        exchangeItem: billState.exchangeItem,
        exchangeUpdate: billState.exchangeUpdate,
        exchangeDelete: billState.exchangeDelete,

        positionList: billState.positionList,
        positionCreate: billState.positionCreate,
        positionItem: billState.positionItem,
        positionUpdate: billState.positionUpdate,
        positionDelete: billState.positionDelete,

        file: billState.file,
        fileCreate: billState.fileUpdate,
        fileListCreate: billState.fileListCreate,
        fileInfo: billState.fileInfo,
        fileUpdate: billState.fileUpdate,
        fileDelete: billState.fileDelete,

        billList: mainState.billList.data
            ? mainState.billList.data.data
            : null,

        inputModalExchange: billState.inputModalExchange,
        inputModal: billState.inputModal,
        inputEmptyExchangeList: billState.inputEmptyExchangeList,

        centFix: settingsState.inputCentFix,
        /** Bill own state - END */
    }
}

export const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        performInputNewPositionRow: (inputNewPositionRow: Models.IPositionOnChangeNewRowData | null): void => {
            dispatch(ThunkBill.performInputNewPositionRow(inputNewPositionRow))
        },
        performInputFileListForUpload: (inputFileListForUpload: Models.IFileListForUpload | null): void => {
            dispatch(ThunkBill.performInputFileListForUpload(inputFileListForUpload))
        },
        performInputUploadedFileList: (inputUploadedFile: Models.IUploadedFileListData | null): void => {
            dispatch(ThunkBill.performInputUploadedFileList(inputUploadedFile))
        },
        performInputPositionRow: (newData: Models.IPositionOnChangeData | null): void => {
            dispatch(ThunkBill.performInputPositionRow(newData))
        },

        performInputNewExchangeRow: (inputNewExchangeRow: Models.IExchangeOnChangeNewRowData | null): void => {
            dispatch(ThunkBill.performInputNewExchangeRow(inputNewExchangeRow))
        },
        performInputExchangeRow: (newData: Models.IExchangeOnChangeData | null): void => {
            dispatch(ThunkBill.performInputExchangeRow(newData))
        },

        performPositionTotalData: (newPositionTotalData: Service.IPositionListResponse | null): void => {
            dispatch(ThunkBill.performPositionTotalData(newPositionTotalData))
        },
        performPositionTotalDataCreate: (newPositionTotalDataItem: Service.IPositionListResponseItem | null): void => {
            dispatch(ThunkBill.performPositionTotalDataCreate(newPositionTotalDataItem))
        },
        performPositionTotalDataUpdate: (newPositionTotalDataUpdate: Service.IPositionListResponseItem | null): void => {
            dispatch(ThunkBill.performPositionTotalDataUpdate(newPositionTotalDataUpdate))
        },
        performPositionTotalDataDelete: (newPositionTotalDataDelete: Service.IPositionListResponseItem | null): void => {
            dispatch(ThunkBill.performPositionTotalDataDelete(newPositionTotalDataDelete))
        },

        performExchangeTotalData: (newExchangeTotalData: Service.IExchangeResponse[] | null): void => {
            dispatch(ThunkBill.performExchangeTotalData(newExchangeTotalData))
        },
        performExchangeTotalDataReset: (): void => {
            dispatch(ThunkBill.performExchangeTotalDataReset())
        },
        performExchangeTotalDataCreate: (newExchangeTotalDataItem: Service.IExchangeResponse | null): void => {
            dispatch(ThunkBill.performExchangeTotalDataCreate(newExchangeTotalDataItem))
        },
        performExchangeTotalDataUpdate: (newExchangeTotalDataUpdate: Service.IExchangeResponse | null): void => {
            dispatch(ThunkBill.performExchangeTotalDataUpdate(newExchangeTotalDataUpdate))
        },

        callPostExchangeCreate: (): void => {
            dispatch(ThunkBill.callPostExchangeCreate())
        },
        callGetExchangeItem: (): void => {
            dispatch(ThunkBill.callGetExchangeItem())
        },
        callPutExchangeUpdate: (): void => {
            dispatch(ThunkBill.callPutExchangeUpdate())
        },
        callDeleteExchangeDelete: (): void => {
            dispatch(ThunkBill.callDeleteExchangeDelete())
        },

        callGetPositionList: (): void => {
            dispatch(ThunkBill.callGetPositionList())
        },
        callPostPositionCreate: (): void => {
            dispatch(ThunkBill.callPostPositionCreate())
        },
        callGetPositionItem: (): void => {
            dispatch(ThunkBill.callGetPositionItem())
        },
        callPutPositionUpdate: (): void => {
            dispatch(ThunkBill.callPutPositionUpdate())
        },
        callDeletePositionDelete: (): void => {
            dispatch(ThunkBill.callDeletePositionDelete())
        },

        callGetFile: (fileId: string): void => {
            dispatch(ThunkBill.callGetFile(fileId))
        },
        callPostFileUpload: (rowId: string, file: File): void => {
            dispatch(ThunkBill.callPostFileUpload())
        },
        callPostFileListUpload: (): void => {
            dispatch(ThunkBill.callPostFileListUpload())
        },
        callGetFileInfo: (): void => {
            dispatch(ThunkBill.callGetFileInfo())
        },
        callPutFileUpdate: (): void => {
            dispatch(ThunkBill.callPutFileUpdate())
        },
        callDeleteFileDelete: (rowId: string, fileId: string): void => {
            dispatch(ThunkBill.callDeleteFileDelete(rowId, fileId))
        },

        performInputModalExchange: (id: string| null): void => {
            dispatch(ThunkBill.performInputModalExchange(id))
        },

        performInputModalOn: (): void => {
            dispatch(ThunkBill.performInputModalOn())
        },
        performInputModalOff: (): void => {
            dispatch(ThunkBill.performInputModalOff())
        },

        performInputEmptyExchangeList: (exchangeList: Models.IExchangeTotalDataItem[] | null): void => {
            dispatch(ThunkBill.performInputEmptyExchangeList(exchangeList))
        },

        performContainerInit: (): void => {
            dispatch(ThunkBill.performContainerInit())
        },
    }
}
