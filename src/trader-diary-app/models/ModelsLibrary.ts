/**
 * Models for Library container.
 *
 * @author Makhonin I.V.
 */

import {defaultValues} from '../common/DefaultValues'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

import { State } from 'trader-diary-app'

export const initialState = {
    get state(): State.ILibraryState {
        return {
            /* START - Reducer Library default state values for additional fields. */
            inputLibraryRow: null,
            libraryTotalData: null,
            libraryList: defaultValues.ServiceStatus,
            bookCreate: defaultValues.ServiceStatus,
            bookItem: defaultValues.ServiceStatus,
            bookUpdate: defaultValues.ServiceStatus,
            bookDelete: defaultValues.ServiceStatus,
            bookMarkRead: defaultValues.ServiceStatus,
            /* END - Reducer Library default state values for additional fields. */
        }
    }
}

export type IPerformInputLibraryRow = (inputLibraryRow: Models.ILibraryOnChangeData | null) => void
export type IPerformLibraryTotalData = (newLibraryTotalData: Service.ILibraryListResponse | null) => void
export type IPerformLibraryTotalDataCreate = (newLibraryTotalDataItem: Service.ILibraryListResponseItem | null) => void
export type IPerformLibraryTotalDataUpdate = (newLibraryTotalDataUpdate: Service.ILibraryListResponseItem | null) => void
export type IPerformLibraryTotalDataDelete = (newLibraryTotalDataDelete: Service.ILibraryListResponseItem | null) => void
export type IPerformLibraryTotalDataReset = () => void
export type ICallGetLibraryList = () => void
export type ICallPostBookCreate = () => void
export type ICallGetBookItem = () => void
export type ICallPutBookUpdate = () => void
export type ICallDeleteBookDelete = () => void
export type ICallPutBookMarkRead = () => void
export type IPerformContainerInit = () => void
