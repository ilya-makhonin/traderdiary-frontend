import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

import * as ThunkBill from '../../redux/thunk/ThunkBill'

import * as ModelsBill from '../../models/ModelsBill'

interface IStateProps extends State.IBillState {
    test: string
}

export interface IDispatchProps {
    callGetBill: ModelsBill.ICallGetBill,
    performContainerInit: ModelsBill.IPerformContainerInit,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    const mainState: State.IBillState = ThunkBill.getInstanceReducerState(state)

    return {
        /** Bill own state - START */
        bill: mainState.bill,
        /** Bill own state - END */
        test: '',
    }
}

export const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        callGetBill: (): void => {
            dispatch(ThunkBill.callGetBill())
        },
        performContainerInit: (): void => {
            dispatch(ThunkBill.performContainerInit())
        },
    }
}
