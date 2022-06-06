import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

import * as ThunkBillArchive from '../../redux/thunk/ThunkBillArchive'

import * as ModelsBillArchive from '../../models/ModelsBillArchive'

interface IStateProps extends State.IBillArchiveState {
    test: string
}

export interface IDispatchProps {
    callGetBillArchive: ModelsBillArchive.ICallGetBillArchive,
    performContainerInit: ModelsBillArchive.IPerformContainerInit,
    performInputArchiveBillId: ModelsBillArchive.IPerformInputArchiveBillId,
    performInputModalDeleteBillOn: ModelsBillArchive.IPerformInputModalDeleteBillOn,
    performInputModalDeleteBillOff: ModelsBillArchive.IPerformInputModalDeleteBillOff,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    const mainState: State.IBillArchiveState = ThunkBillArchive.getInstanceReducerState(state)

    return {
        /** BillArchive own state - START */
        inputArchiveBillId: mainState.inputArchiveBillId,
        inputModalDeleteBill: mainState.inputModalDeleteBill,
        bill: mainState.bill,
        /** BillArchive own state - END */
        test: '',
    }
}

export const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        callGetBillArchive: (): void => {
            dispatch(ThunkBillArchive.callGetBillArchive())
        },
        performInputArchiveBillId: (inputArchiveBillId: string): void => {
            dispatch(ThunkBillArchive.performInputArchiveBillId(inputArchiveBillId))
        },
        performInputModalDeleteBillOn: (): void => {
            dispatch(ThunkBillArchive.performInputModalDeleteBillOn())
        },
        performInputModalDeleteBillOff: (): void => {
            dispatch(ThunkBillArchive.performInputModalDeleteBillOff())
        },
        performContainerInit: (): void => {
            dispatch(ThunkBillArchive.performContainerInit())
        },
    }
}
