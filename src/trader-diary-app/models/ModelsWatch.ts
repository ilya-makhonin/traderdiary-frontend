/**
 * Models for Watch container.
 *
 * @author Makhonin I.V.
 */

import {defaultValues} from '../common/DefaultValues'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

import { State } from 'trader-diary-app'

export const initialState = {
    get state(): State.IWatchState {
        return {
            /* START - Reducer Watch default state values for additional fields. */
            inputNewWatchRow: null,
            inputFileListForUpload: null,
            inputUploadedFileList: null,
            inputWatchRow: null,
            watchTotalData: null,
            watchList: defaultValues.ServiceStatus,
            watchCreate: defaultValues.ServiceStatus,
            watchItem: defaultValues.ServiceStatus,
            watchUpdate: defaultValues.ServiceStatus,
            watchDelete: defaultValues.ServiceStatus,
            file: defaultValues.ServiceStatus,
            fileCreate: defaultValues.ServiceStatus,
            fileListCreate: defaultValues.ServiceStatus,
            fileInfo: defaultValues.ServiceStatus,
            fileUpdate: defaultValues.ServiceStatus,
            fileDelete: defaultValues.ServiceStatus,
            /* END - Reducer Watch default state values for additional fields. */
        }
    }
}

export type IPerformInputNewWatchRow = (inputNewWatchRow: Models.IWatchOnChangeNewRowData | null) => void
export type IPerformInputFileListForUpload = (inputFileListForUpload: Models.IFileListForUpload | null) => void
export type IPerformInputUploadedFile = (inputUploadedFile: Models.IUploadedFileListData | null) => void
export type IPerformInputWatchRow = (inputWatchRow: Models.IWatchOnChangeData | null) => void
export type IPerformWatchTotalData = (newWatchTotalData: Service.IWatchListResponse | null) => void
export type IPerformWatchTotalDataCreate = (newWatchTotalDataItem: Service.IWatchListResponseItem | null) => void
export type IPerformWatchTotalDataUpdate = (newWatchTotalDataUpdate: Service.IWatchListResponseItem | null) => void
export type IPerformWatchTotalDataDelete = (newWatchTotalDataDelete: Service.IWatchListResponseItem | null) => void
export type ICallGetWatchList = () => void
export type ICallPostWatchCreate = () => void
export type ICallGetWatchItem = () => void
export type ICallPutWatchUpdate = () => void
export type ICallDeleteWatchDelete = () => void
export type ICallGetFile = (fileId: string) => void
export type ICallPostFileUpload = () => void
export type ICallPostFileListUpload = () => void
export type ICallGetFileInfo = () => void
export type ICallPutFileUpdate = () => void
export type ICallDeleteFileDelete = (rowId: string, fileId: string) => void
export type IPerformContainerInit = () => void
