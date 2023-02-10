import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'
import { State } from 'trader-diary-app'

import * as ThunkBillArchive from '../../redux/thunk/ThunkBillArchive'

import * as ModelsBillArchive from '../../models/ModelsBillArchive'

interface IStateProps extends State.IBillArchiveState {
    test: string
}

export interface IDispatchProps {
    performInputArchiveBillId: ModelsBillArchive.IPerformInputArchiveBillId,
    performInputModalDeleteBillOn: ModelsBillArchive.IPerformInputModalDeleteBillOn,
    performInputModalDeleteBillOff: ModelsBillArchive.IPerformInputModalDeleteBillOff,
    callGetArchiveList: ModelsBillArchive.ICallGetArchiveList,
    callPostArchiveCreate: ModelsBillArchive.ICallPostArchiveCreate,
    callGetArchiveItem: ModelsBillArchive.ICallGetArchiveItem,
    callDeleteArchiveDelete: ModelsBillArchive.ICallDeleteArchiveDelete,
    performInputModalExchange: ModelsBillArchive.IPerformInputModalExchange,
    performInputArchiveBill: ModelsBillArchive.IPerformInputArchiveBill,
    performContainerInit: ModelsBillArchive.IPerformContainerInit,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    const billArchiveState: State.IBillArchiveState = ThunkBillArchive.getInstanceReducerState(state)

    return {
        /** BillArchive own state - START */
        inputArchiveBillId: billArchiveState.inputArchiveBillId,
        inputModalDeleteBill: billArchiveState.inputModalDeleteBill,

        inputModalExchange: billArchiveState.inputModalExchange,
        inputArchiveBill: billArchiveState.inputArchiveBill,

        archiveList: billArchiveState.archiveList,
        archiveCreate: billArchiveState.archiveCreate,
        archiveItem: billArchiveState.archiveItem,
        archiveDelete: billArchiveState.archiveDelete,
        /** BillArchive own state - END */
        test: '',
    }
}

export const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        performInputArchiveBillId: (inputArchiveBillId: string | null): void => {
            dispatch(ThunkBillArchive.performInputArchiveBillId(inputArchiveBillId))
        },
        performInputModalDeleteBillOn: (): void => {
            dispatch(ThunkBillArchive.performInputModalDeleteBillOn())
        },
        performInputModalDeleteBillOff: (): void => {
            dispatch(ThunkBillArchive.performInputModalDeleteBillOff())
        },
        callGetArchiveList: (): void => {
            dispatch(ThunkBillArchive.callGetArchiveList())
        },
        callPostArchiveCreate: (): void => {
            dispatch(ThunkBillArchive.callPostArchiveCreate())
        },
        callGetArchiveItem: (): void => {
            dispatch(ThunkBillArchive.callGetArchiveItem())
        },
        callDeleteArchiveDelete: (): void => {
            dispatch(ThunkBillArchive.callDeleteArchiveDelete())
        },
        performInputModalExchange: (inputModalExchange: Service.IArchiveExchangeResponseItem[] | null): void => {
            dispatch(ThunkBillArchive.performInputModalExchange(inputModalExchange))
        },
        performInputArchiveBill: (inputArchiveBill: Models.IArchiveRequestData | null): void => {
            dispatch(ThunkBillArchive.performInputArchiveBill(inputArchiveBill))
        },
        performContainerInit: (): void => {
            dispatch(ThunkBillArchive.performContainerInit())
        },
    }
}
