import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

import * as ThunkAllMashines from '../../redux/thunk/ThunkAllMashines'
import * as ModelsAllMashines from '../../models/ModelsAllMashines'

interface IStateProps extends State.IAllMashinesState {
    // FIXME - hide tslint error
    test: string,
}

export interface IDispatchProps {
    callGetSprinkler: ModelsAllMashines.ICallGetSprinkler,
    performContainerInit: ModelsAllMashines.IPerformContainerInit,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    const allMashinesState: State.IAllMashinesState = ThunkAllMashines.getInstanceReducerState(state)

    return {
        /** AllMashines own state - START */

        // FIXME - hide tslint error
        test: allMashinesState.test,
        /** AllMashines own state - END */
    }
}

export const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        performContainerInit: (): void => {
            dispatch(ThunkAllMashines.performContainerInit())
        },
        callGetSprinkler: (): void => {
            dispatch(ThunkAllMashines.callGetSprinkler())
        },
    }
}
