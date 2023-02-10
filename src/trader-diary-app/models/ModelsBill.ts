/**
 * Models for Bill container.
 *
 * @author Makhonin I.V.
 */

import {defaultValues} from '../common/DefaultValues'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

import { State } from 'trader-diary-app'

export const initialState = {
    get state(): State.IBillState {
        return {
            /* START - Reducer Bill default state values for additional fields. */
            inputNewPositionRow: null,
            inputFileListForUpload: null,
            inputUploadedFileList: null,
            inputPositionRow: null,

            inputNewExchangeRow: null,
            inputExchangeRow: null,

            positionTotalData: null,
            exchangeTotalData: null,

            exchangeCreate: defaultValues.ServiceStatus,
            exchangeItem: defaultValues.ServiceStatus,
            exchangeUpdate: defaultValues.ServiceStatus,
            exchangeDelete: defaultValues.ServiceStatus,

            positionList: defaultValues.ServiceStatus,
            positionCreate: defaultValues.ServiceStatus,
            positionItem: defaultValues.ServiceStatus,
            positionUpdate: defaultValues.ServiceStatus,
            positionDelete: defaultValues.ServiceStatus,

            file: defaultValues.ServiceStatus,
            fileCreate: defaultValues.ServiceStatus,
            fileListCreate: defaultValues.ServiceStatus,
            fileInfo: defaultValues.ServiceStatus,
            fileUpdate: defaultValues.ServiceStatus,
            fileDelete: defaultValues.ServiceStatus,

            billList: null,

            inputModalExchange: null,
            inputModal: defaultValues.boolean,
            inputEmptyExchangeList: null,
            /* END - Reducer Bill default state values for additional fields. */
        }
    }
}

export type IPerformInputNewPositionRow = (inputNewPositionRow: Models.IPositionOnChangeNewRowData | null) => void
export type IPerformInputFileListForUpload = (inputFileListForUpload: Models.IFileListForUpload | null) => void
export type IPerformInputUploadedFile = (inputUploadedFile: Models.IUploadedFileListData | null) => void
export type IPerformInputPositionRow = (newData: Models.IPositionOnChangeData | null) => void

export type IPerformInputNewExchangeRow = (inputNewExchangeRow: Models.IExchangeOnChangeNewRowData | null) => void
export type IPerformInputExchangeRow = (newData: Models.IExchangeOnChangeData | null) => void

export type IPerformPositionTotalData = (newPositionTotalData: Service.IPositionListResponse | null) => void
export type IPerformPositionTotalDataCreate = (newPositionTotalDataItem: Service.IPositionListResponseItem | null) => void
export type IPerformPositionTotalDataUpdate = (newPositionTotalDataUpdate: Service.IPositionListResponseItem | null) => void
export type IPerformPositionTotalDataDelete = (newPositionTotalDataDelete: Service.IPositionListResponseItem | null) => void

export type IPerformExchangeTotalData = (newExchangeTotalData: Service.IExchangeResponse[] | null) => void
export type IPerformExchangeTotalDataReset = () => void
export type IPerformExchangeTotalDataCreate = (newExchangeTotalDataItem: Service.IExchangeResponse | null) => void
export type IPerformExchangeTotalDataUpdate = (newExchangeTotalDataUpdate: Service.IExchangeResponse | null) => void

export type ICallPostExchangeCreate = () => void
export type ICallGetExchangeItem = () => void
export type ICallPutExchangeUpdate = () => void
export type ICallDeleteExchangeDelete = () => void

export type ICallGetPositionList = () => void
export type ICallPostPositionCreate = () => void
export type ICallGetPositionItem = () => void
export type ICallPutPositionUpdate = () => void
export type ICallDeletePositionDelete = () => void

export type ICallGetFile = (fileId: string) => void
export type ICallPostFileUpload = (rowId: string, file: File) => void
export type ICallPostFileListUpload = () => void
export type ICallGetFileInfo = () => void
export type ICallPutFileUpdate = () => void
export type ICallDeleteFileDelete = (rowId: string, fileId: string) => void

export type IPerformInputModalExchange = (id: string | null) => void

export type IPerformInputModalOn = () => void
export type IPerformInputModalOff = () => void

export type IPerformInputEmptyExchangeList = (exchangeList: Models.IExchangeTotalDataItem[] | null) => void

export type IPerformContainerInit = () => void
