/**
 * Models for All Mashines container.
 *
 * @author Makhonin I.V.
 */

import {defaultValues} from './Models'

import {Enums} from 'trader-diary-app'
import {Models} from 'trader-diary-app'

export const initialState = {
    get state(): Models.IAllMashinesState {
        return {
            machineUuidList: defaultValues.MachineUuidList,
            machineUuidListStatus: defaultValues.ServiceStatus,
            machineInfoList: defaultValues.MachineInfoListResponse,
            machineInfoListStatus: defaultValues.ServiceStatus,
            /* START - Reducer Authorization default state values for additional fields. */

            /* END - Reducer Authorization default state values for additional fields. */
        }
    }
}

export type ICallGetSprinkler = () => void
export type ICallGetMashineInfoList = () => void
export type IPerformContainerInit = () => void
