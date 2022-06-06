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
    callGetMain: ModelsMain.ICallGetMain,
    performInputMainGoal: ModelsMain.IPerformInputMainGoal,
    performInputMainImage: ModelsMain.IPerformInputMainImage,
    performInputNewBillName: ModelsMain.IPerformInputNewBillName,
    performSignOut: ModelsAuthorization.PerformSignOut,
    performInputMainGoalEditOn: ModelsMain.IPerformInputMainGoalEditOn,
    performInputMainGoalEditOff: ModelsMain.IPerformInputMainGoalEditOff,
    performInputNewBillOn: ModelsMain.IPerformInputNewBillOn,
    performInputNewBillOff: ModelsMain.IPerformInputNewBillOff,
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
        inputMainGoalEdit: mainState.inputMainGoalEdit,
        inputNewBill: mainState.inputNewBill,
        main: mainState.main,
        /** Main own state - END */
        test: '',
    }
}

export const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        callGetMain: (): void => {
            dispatch(ThunkMain.callGetMain())
        },
        performInputMainGoal: (goal: string): void => {
            dispatch(ThunkMain.performInputMainGoal(goal))
        },
        performInputMainImage: (image: File | string): void => {
            dispatch(ThunkMain.performInputMainImage(image))
        },
        performInputNewBillName: (newBill: string): void => {
            dispatch(ThunkMain.performInputNewBillName(newBill))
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
        performContainerInit: (): void => {
            dispatch(ThunkMain.performContainerInit())
        },
    }
}
