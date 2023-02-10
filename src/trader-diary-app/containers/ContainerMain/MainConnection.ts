import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

import * as ThunkMain from '../../redux/thunk/ThunkMain'
import * as ThunkAuthorization from '../../redux/thunk/ThunkAuthorization'

import * as ModelsMain from '../../models/ModelsMain'
import * as ModelsAuthorization from '../../models/ModelsAuthorization'

interface IStateProps extends State.IMainState {
    test: string
}

export interface IDispatchProps {
    performInputMainGoal: ModelsMain.IPerformInputMainGoal,
    performInputMainImage: ModelsMain.IPerformInputMainImage,
    performInputNewBillName: ModelsMain.IPerformInputNewBillName,
    performInputBillNameEdit: ModelsMain.IPerformInputBillNameEdit,
    performSignOut: ModelsAuthorization.PerformSignOut,
    performInputMainGoalEditOn: ModelsMain.IPerformInputMainGoalEditOn,
    performInputMainGoalEditOff: ModelsMain.IPerformInputMainGoalEditOff,
    performInputNewBillOn: ModelsMain.IPerformInputNewBillOn,
    performInputNewBillOff: ModelsMain.IPerformInputNewBillOff,
    performInputBillDelete: ModelsMain.IPerformInputBillDelete,
    callGetPrimaryTarget: ModelsMain.ICallGetPrimaryTarget,
    callPostPrimaryTargetCreate: ModelsMain.ICallPostPrimaryTargetCreate,
    callGetBillList: ModelsMain.ICallGetBillList,
    callPostBillCreate: ModelsMain.ICallPostBillCreate,
    callGetBillItem: ModelsMain.ICallGetBillItem,
    callPutBillUpdate: ModelsMain.ICallPutBillUpdate,
    callDeleteBillDelete: ModelsMain.ICallDeleteBillDelete,
    callGetFile: ModelsMain.ICallGetFile,
    callPostFileUpload: ModelsMain.ICallPostFileUpload,
    callGetFileInfo: ModelsMain.ICallGetFileInfo,
    callPutFileUpdate: ModelsMain.ICallPutFileUpdate,
    callDeleteFileDelete: ModelsMain.ICallDeleteFileDelete,
    performContainerInit: ModelsMain.IPerformContainerInit,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    const mainState: State.IMainState = ThunkMain.getInstanceReducerState(state)

    return {
        /** Main own state - START */
        inputMainGoal: mainState.inputMainGoal,
        inputMainImage: mainState.inputMainImage,
        inputNewBillName: mainState.inputNewBillName,
        inputBillNameEdit: mainState.inputBillNameEdit,
        inputMainGoalEdit: mainState.inputMainGoalEdit,
        inputNewBill: mainState.inputNewBill,
        inputBillDelete: mainState.inputBillDelete,
        primaryTarget: mainState.primaryTarget,
        primaryTargetCreate: mainState.primaryTargetCreate,
        billList: mainState.billList,
        billCreate: mainState.billCreate,
        billItem: mainState.billItem,
        billUpdate: mainState.billUpdate,
        billDelete: mainState.billDelete,
        file: mainState.file,
        fileCreate: mainState.fileCreate,
        fileInfo: mainState.fileInfo,
        fileUpdate: mainState.fileUpdate,
        fileDelete: mainState.fileDelete,
        /** Main own state - END */
        test: '',
    }
}

export const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        performInputMainGoal: (goal: string | null): void => {
            dispatch(ThunkMain.performInputMainGoal(goal))
        },
        performInputMainImage: (image: File | null): void => {
            dispatch(ThunkMain.performInputMainImage(image))
        },
        performInputNewBillName: (newBill: string): void => {
            dispatch(ThunkMain.performInputNewBillName(newBill))
        },
        performInputBillNameEdit: (billName: Models.IBillNameEdit): void => {
            dispatch(ThunkMain.performInputBillNameEdit(billName))
        },
        performSignOut: (): void => {
            dispatch(ThunkAuthorization.performSignOut())
        },
        performInputMainGoalEditOn: (): void => {
            dispatch(ThunkMain.performInputMainGoalEditOn())
        },
        performInputMainGoalEditOff: (): void => {
            dispatch(ThunkMain.performInputMainGoalEditOff())
        },
        performInputNewBillOn: (): void => {
            dispatch(ThunkMain.performInputNewBillOn())
        },
        performInputNewBillOff: (): void => {
            dispatch(ThunkMain.performInputNewBillOff())
        },
        performInputBillDelete: (inputBillDelete: string | null): void => {
            dispatch(ThunkMain.performInputBillDelete(inputBillDelete))
        },
        callGetPrimaryTarget: (): void => {
            dispatch(ThunkMain.callGetPrimaryTarget())
        },
        callPostPrimaryTargetCreate: (): void => {
            dispatch(ThunkMain.callPostPrimaryTargetCreate())
        },
        callGetBillList: (): void => {
            dispatch(ThunkMain.callGetBillList())
        },
        callPostBillCreate: (): void => {
            dispatch(ThunkMain.callPostBillCreate())
        },
        callGetBillItem: (): void => {
            dispatch(ThunkMain.callGetBillItem())
        },
        callPutBillUpdate: (): void => {
            dispatch(ThunkMain.callPutBillUpdate())
        },
        callDeleteBillDelete: (): void => {
            dispatch(ThunkMain.callDeleteBillDelete())
        },
        callGetFile: (): void => {
            dispatch(ThunkMain.callGetFile())
        },
        callPostFileUpload: (): void => {
            dispatch(ThunkMain.callPostFileUpload())
        },
        callGetFileInfo: (): void => {
            dispatch(ThunkMain.callGetFileInfo())
        },
        callPutFileUpdate: (): void => {
            dispatch(ThunkMain.callPutFileUpdate())
        },
        callDeleteFileDelete: (): void => {
            dispatch(ThunkMain.callDeleteFileDelete())
        },
        performContainerInit: (): void => {
            dispatch(ThunkMain.performContainerInit())
        },
    }
}
