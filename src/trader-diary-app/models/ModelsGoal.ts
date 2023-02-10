/**
 * Models for Goal container.
 *
 * @author Makhonin I.V.
 */

import {defaultValues} from '../common/DefaultValues'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

import { State } from 'trader-diary-app'

export const initialState = {
    get state(): State.IGoalState {
        return {
            /* START - Reducer Goal default state values for additional fields. */
            inputNewGoalRow: null,
            inputFileListForUpload: null,
            inputUploadedFileList: null,
            inputGoalRow: null,
            goalTotalData: null,
            goalList: defaultValues.ServiceStatus,
            goalCreate: defaultValues.ServiceStatus,
            goalItem: defaultValues.ServiceStatus,
            goalUpdate: defaultValues.ServiceStatus,
            goalDelete: defaultValues.ServiceStatus,
            file: defaultValues.ServiceStatus,
            fileCreate: defaultValues.ServiceStatus,
            fileListCreate: defaultValues.ServiceStatus,
            fileInfo: defaultValues.ServiceStatus,
            fileUpdate: defaultValues.ServiceStatus,
            fileDelete: defaultValues.ServiceStatus,
            /* END - Reducer Goal default state values for additional fields. */
        }
    }
}

export type IPerformInputNewGoalRow = (inputNewGoalRow: Models.IGoalOnChangeNewRowData | null) => void
export type IPerformInputFileListForUpload = (inputFileListForUpload: Models.IFileListForUpload | null) => void
export type IPerformInputUploadedFile = (inputUploadedFile: Models.IUploadedFileListData | null) => void
export type IPerformInputGoalRow = (inputGoalRow: Models.IGoalOnChangeData | null) => void
export type IPerformGoalTotalData = (newGoalTotalData: Service.IGoalListResponse | null) => void
export type IPerformGoalTotalDataCreate = (newGoalTotalDataItem: Service.IGoalListResponseItem | null) => void
export type IPerformGoalTotalDataUpdate = (newGoalTotalDataUpdate: Service.IGoalListResponseItem | null) => void
export type ICallGetGoalList = () => void
export type ICallPostGoalCreate = () => void
export type ICallGetGoalItem = () => void
export type ICallPutGoalUpdate = () => void
export type ICallDeleteGoalDelete = () => void
export type ICallGetFile = (fileId: string) => void
export type ICallPostFileUpload = () => void
export type ICallPostFileListUpload = () => void
export type ICallGetFileInfo = () => void
export type ICallPutFileUpdate = () => void
export type ICallDeleteFileDelete = (rowId: string, fileId: string) => void
export type IPerformContainerInit = () => void
