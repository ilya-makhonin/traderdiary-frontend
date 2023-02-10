/**
 * Models for Note container.
 *
 * @author Makhonin I.V.
 */

import {defaultValues} from '../common/DefaultValues'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

import { State } from 'trader-diary-app'

export const initialState = {
    get state(): State.INoteState {
        return {
            /* START - Reducer Note default state values for additional fields. */
            inputNewNoteRow: null,
            inputFileListForUpload: null,
            inputUploadedFileList: null,
            inputNoteRow: null,
            noteTotalData: null,
            noteList: defaultValues.ServiceStatus,
            noteCreate: defaultValues.ServiceStatus,
            noteItem: defaultValues.ServiceStatus,
            noteUpdate: defaultValues.ServiceStatus,
            noteDelete: defaultValues.ServiceStatus,
            file: defaultValues.ServiceStatus,
            fileCreate: defaultValues.ServiceStatus,
            fileListCreate: defaultValues.ServiceStatus,
            fileInfo: defaultValues.ServiceStatus,
            fileUpdate: defaultValues.ServiceStatus,
            fileDelete: defaultValues.ServiceStatus,
            /* END - Reducer Note default state values for additional fields. */
        }
    }
}

export type IPerformInputNewNoteRow = (inputNewNotehRow: Models.INoteOnChangeNewRowData | null) => void
export type IPerformInputFileListForUpload = (inputFileListForUpload: Models.IFileListForUpload | null) => void
export type IPerformInputUploadedFile = (inputUploadedFile: Models.IUploadedFileListData | null) => void
export type IPerformInputNoteRow = (newData: Models.INoteOnChangeData | null) => void
export type IPerformNoteTotalData = (newNoteTotalData: Service.INoteListResponse | null) => void
export type IPerformNoteTotalDataCreate = (newNoteTotalDataItem: Service.INoteListResponseItem | null) => void
export type IPerformNoteTotalDataUpdate = (newNoteTotalDataUpdate: Service.INoteListResponseItem | null) => void
export type IPerformNoteTotalDataDelete = (newNoteTotalDataDelete: Service.INoteListResponseItem | null) => void
export type ICallGetNoteList = () => void
export type ICallPostNoteCreate = () => void
export type ICallGetNoteItem = () => void
export type ICallPutNoteUpdate = () => void
export type ICallDeleteNoteDelete = () => void
export type ICallGetFile = (fileId: string) => void
export type ICallPostFileUpload = (rowId: string, file: File) => void
export type ICallPostFileListUpload = () => void
export type ICallGetFileInfo = () => void
export type ICallPutFileUpdate = () => void
export type ICallDeleteFileDelete = (rowId: string, fileId: string) => void
export type IPerformContainerInit = () => void
