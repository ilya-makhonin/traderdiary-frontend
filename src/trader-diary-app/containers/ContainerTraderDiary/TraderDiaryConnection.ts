import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

import * as ThunkAuthorization from '../../redux/thunk/ThunkAuthorization'
import {
    PerformSignOut,
    PerformCheckUserAuthorization,
} from '../../models/ModelsAuthorization'

export interface IStateProps {
    inputAuthorization: boolean,
}

export interface IDispatchProps {
    performSignOut: PerformSignOut,
    performCheckUserAuthorization: PerformCheckUserAuthorization,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    return {
        inputAuthorization: ThunkAuthorization.getInstanceReducerState(state).inputAuthorization,
    }
}

export const mapDispatchToProps = (dispatch: Function): IDispatchProps => {
    return {
        performSignOut: (): void => {
            dispatch(ThunkAuthorization.performSignOut())
        },
        performCheckUserAuthorization: (): void => {
            dispatch(ThunkAuthorization.performCheckUserAuthorization())
        },
    }
}
