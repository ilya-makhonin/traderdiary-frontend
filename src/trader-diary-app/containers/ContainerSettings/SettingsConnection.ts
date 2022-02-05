import { Models } from 'trader-diary-models'

import { Enums } from 'trader-diary-enums'
import { State } from 'trader-diary-app'

import * as ThunkSettings from '../../redux/thunk/ThunkSettings'
import * as ThunkAuthorization from '../../redux/thunk/ThunkAuthorization'

import * as ModelsSettings from '../../models/ModelsSettings'
import * as ModelsAuthorization from '../../models/ModelsAuthorization'

interface IStateProps extends State.ISettingsState {
    test: string
}

export interface IDispatchProps {
    performInputBrokerCommission: ModelsSettings.IPerformInputBrokerCommission,
    performInputArchiveBill: ModelsSettings.IPerformInputArchiveBill,
    performInputArchiveStartDate: ModelsSettings.IPerformInputArchiveStartDate,
    performInputArchiveEndDate: ModelsSettings.IPerformInputArchiveEndDate,
    performInputCentFix: ModelsSettings.IPerformInputCentFix,
    performSignOut: ModelsAuthorization.PerformSignOut,
    performContainerInit: ModelsSettings.IPerformContainerInit,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    const settingsState: State.ISettingsState = ThunkSettings.getInstanceReducerState(state)

    return {
        /** Settings own state - START */
        inputBrokerCommission: settingsState.inputBrokerCommission,
        inputArchiveBill: settingsState.inputArchiveBill,
        inputStartArchiveDate: settingsState.inputStartArchiveDate,
        inputEndArchiveDate: settingsState.inputEndArchiveDate,
        inputCentFix: settingsState.inputCentFix,
        /** Settings own state - END */
        test: '',
    }
}

export const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        performInputBrokerCommission: (commission: string): void => {
            dispatch(ThunkSettings.performInputBrokerCommission(commission))
        },
        performInputArchiveBill: (bill: string): void => {
            dispatch(ThunkSettings.performInputArchiveBill(bill))
        },
        performInputArchiveStartDate: (startDate: Date): void => {
            dispatch(ThunkSettings.performInputArchiveStartDate(startDate))
        },
        performInputArchiveEndDate: (endDate: Date): void => {
            dispatch(ThunkSettings.performInputArchiveEndDate(endDate))
        },
        performInputCentFix: (centFixType: Enums.CentFixType): void => {
            dispatch(ThunkSettings.performInputCentFix(centFixType))
        },
        performSignOut: (): void => {
            dispatch(ThunkAuthorization.performSignOut())
        },
        performContainerInit: (): void => {
            dispatch(ThunkSettings.performContainerInit())
        },
    }
}
