/**
 * Reducer of Settings container.
 *
 * @author Makhonin I.V.
 */

import { handleActions } from 'redux-actions'

import {
    Config,
    GlobalUtil,
} from 'trader-diary-app'

import { Models } from 'trader-diary-models'
import { State } from 'trader-diary-app'

import * as actionsSettings from '../action/ActionSettings'
import * as ModelsSettings from '../../models/ModelsSettings'

const isDev: boolean = Config.getIsDevelopmentMode()

const handleActionsCustom = handleActions as any

const reducerAuthorized = handleActionsCustom({

    [actionsSettings.PERFORM_INPUT_BROKER_COMMISSION]: (state: State.ISettingsState, action: Models.IAction<actionsSettings.PERFORM_INPUT_BROKER_COMMISSION_PAYLOAD>): State.ISettingsState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsSettings.PERFORM_INPUT_BROKER_COMMISSION)

        let result: State.ISettingsState = {
            ...state,
            inputBrokerCommission: action.payload.commission,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsSettings.PERFORM_INPUT_BROKER_COMMISSION, 100, isDev)

        return result
    },

    [actionsSettings.PERFORM_INPUT_ARCHIVE_BILL]: (state: State.ISettingsState, action: Models.IAction<actionsSettings.PERFORM_INPUT_ARCHIVE_BILL_PAYLOAD>): State.ISettingsState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsSettings.PERFORM_INPUT_ARCHIVE_BILL)

        let result: State.ISettingsState = {
            ...state,
            inputArchiveBill: action.payload.bill,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsSettings.PERFORM_INPUT_ARCHIVE_BILL, 100, isDev)

        return result
    },

    [actionsSettings.PERFORM_INPUT_ARCHIVE_START_DATE]: (state: State.ISettingsState, action: Models.IAction<actionsSettings.PERFORM_INPUT_ARCHIVE_START_DATE_PAYLOAD>): State.ISettingsState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsSettings.PERFORM_INPUT_ARCHIVE_START_DATE)

        let result: State.ISettingsState = {
            ...state,
            inputStartArchiveDate: action.payload.startDate,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsSettings.PERFORM_INPUT_ARCHIVE_START_DATE, 100, isDev)

        return result
    },

    [actionsSettings.PERFORM_INPUT_ARCHIVE_END_DATE]: (state: State.ISettingsState, action: Models.IAction<actionsSettings.PERFORM_INPUT_ARCHIVE_END_DATE_PAYLOAD>): State.ISettingsState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsSettings.PERFORM_INPUT_ARCHIVE_END_DATE)

        let result: State.ISettingsState = {
            ...state,
            inputEndArchiveDate: action.payload.endDate,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsSettings.PERFORM_INPUT_ARCHIVE_END_DATE, 100, isDev)

        return result
    },

    [actionsSettings.PERFORM_ARCHIVE]: (state: State.ISettingsState, action: Models.IAction<actionsSettings.PERFORM_ARCHIVE_PAYLOAD>): State.ISettingsState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsSettings.PERFORM_ARCHIVE)

        let result: State.ISettingsState = {
            ...state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsSettings.PERFORM_ARCHIVE, 100, isDev)

        return result
    },

    [actionsSettings.PERFORM_INPUT_CENT_FIX]: (state: State.ISettingsState, action: Models.IAction<actionsSettings.PERFORM_INPUT_CENT_FIX_PAYLOAD>): State.ISettingsState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsSettings.PERFORM_INPUT_CENT_FIX)

        let result: State.ISettingsState = {
            ...state,
            inputCentFix: action.payload.centFixType,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsSettings.PERFORM_INPUT_CENT_FIX, 100, isDev)

        return result
    },

    [actionsSettings.PERFORM_CONTAINER_INIT]: (state: State.ISettingsState, action: Models.IAction<actionsSettings.PERFORM_CONTAINER_INIT_PAYLOAD>): State.ISettingsState => {

        GlobalUtil.checkTime.performanceCheckStart('REDUCER: ' + actionsSettings.PERFORM_CONTAINER_INIT)

        let result: State.ISettingsState = {
            ...ModelsSettings.initialState.state,
        }

        GlobalUtil.checkTime.performanceCheckStop('REDUCER: ' + actionsSettings.PERFORM_CONTAINER_INIT, 100, isDev)

        return result
    },

}, ModelsSettings.initialState.state)

export default reducerAuthorized
