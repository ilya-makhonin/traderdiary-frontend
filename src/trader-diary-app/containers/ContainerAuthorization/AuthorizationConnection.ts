import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

import * as ThunkAuthorization from '../../redux/thunk/ThunkAuthorization'
import * as ModelsAuthorization from '../../models/ModelsAuthorization'

interface IStateProps extends State.IAuthorizationState {
    test: string
}

export interface IDispatchProps {
    performInputLogin: ModelsAuthorization.PerformInputLogin,
    performInputPassword: ModelsAuthorization.PerformInputPassword,
    performContainerInit: ModelsAuthorization.IPerformContainerInit,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    const authorizationState: State.IAuthorizationState = ThunkAuthorization.getInstanceReducerState(state)

    return {
        /** Authorization own state - START */

        // FIXME - hide tslint error
        inputLogin: authorizationState.inputLogin,
        inputPassword: authorizationState.inputPassword,

        /** Authorization own state - END */
        test: '',
    }
}

export const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        performInputLogin: (login: string): void => {
            dispatch(ThunkAuthorization.performInputLogin(login))
        },
        performInputPassword: (password: string): void => {
            dispatch(ThunkAuthorization.performInputPassword(password))
        },
        performContainerInit: (): void => {
            dispatch(ThunkAuthorization.performContainerInit())
        },
    }
}
