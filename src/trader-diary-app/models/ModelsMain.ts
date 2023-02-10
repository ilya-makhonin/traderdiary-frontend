/**
 * Models for Main container.
 *
 * @author Makhonin I.V.
 */

import {defaultValues} from '../common/DefaultValues'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

export const initialState = {
    get state(): State.IMainState {
        return {
            /* START - Reducer Main default state values for additional fields. */
            inputMainGoal: null,
            inputNewBillName: defaultValues.string,
            inputBillNameEdit: null,
            inputMainImage: null,
            inputMainGoalEdit: defaultValues.boolean,
            inputNewBill: defaultValues.boolean,
            inputBillDelete: null,
            primaryTarget: defaultValues.ServiceStatus,
            primaryTargetCreate: defaultValues.ServiceStatus,
            billList: defaultValues.ServiceStatus,
            billCreate: defaultValues.ServiceStatus,
            billItem: defaultValues.ServiceStatus,
            billUpdate: defaultValues.ServiceStatus,
            billDelete: defaultValues.ServiceStatus,
            file: defaultValues.ServiceStatus,
            fileCreate: defaultValues.ServiceStatus,
            fileInfo: defaultValues.ServiceStatus,
            fileUpdate: defaultValues.ServiceStatus,
            fileDelete: defaultValues.ServiceStatus,
            /* END - Reducer Main default state values for additional fields. */
        }
    }
}

export type IPerformInputMainGoal = (goal: string | null) => void
export type IPerformInputNewBillName = (billName: string) => void
export type IPerformInputBillNameEdit = (billName: Models.IBillNameEdit) => void
export type IPerformInputMainImage = (image: File | null) => void
export type IPerformInputMainGoalEditOn = () => void
export type IPerformInputMainGoalEditOff = () => void
export type IPerformInputNewBillOn = () => void
export type IPerformInputNewBillOff = () => void
export type IPerformInputBillDelete = (inputBillDelete: string | null) => void
export type ICallGetPrimaryTarget = () => void
export type ICallPostPrimaryTargetCreate = () => void
export type ICallGetBillList = () => void
export type ICallPostBillCreate = () => void
export type ICallGetBillItem = () => void
export type ICallPutBillUpdate = () => void
export type ICallDeleteBillDelete = () => void
export type ICallGetFile = () => void
export type ICallPostFileUpload = () => void
export type ICallGetFileInfo = () => void
export type ICallPutFileUpdate = () => void
export type ICallDeleteFileDelete = () => void
export type IPerformContainerInit = () => void
