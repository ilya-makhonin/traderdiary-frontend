/**
 * Actions of Settings container.
 *
 * @author Makhonin I.V.
 */

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

export const PERFORM_INPUT_BROKER_COMMISSION: string = 'CONTAINER_SETTINGS_PERFORM_INPUT_BROKER_COMMISSION'
export const PERFORM_INPUT_ARCHIVE_BILL: string = 'CONTAINER_SETTINGS_PERFORM_INPUT_ARCHIVE_BILL'
export const PERFORM_INPUT_ARCHIVE_START_DATE: string = 'CONTAINER_SETTINGS_PERFORM_INPUT_ARCHIVE_START_DATE'
export const PERFORM_INPUT_ARCHIVE_END_DATE: string = 'CONTAINER_SETTINGS_PERFORM_INPUT_ARCHIVE_END_DATE'
export const PERFORM_ARCHIVE: string = 'CONTAINER_SETTINGS_PERFORM_ARCHIVE'
export const PERFORM_INPUT_CENT_FIX: string = 'CONTAINER_SETTINGS_PERFORM_INPUT_CENT_FIX'

export const PERFORM_CONTAINER_INIT: string = 'CONTAINER_SETTINGS_PERFORM_CONTAINER_INIT'

export type PERFORM_INPUT_BROKER_COMMISSION_PAYLOAD = { commission: string }
export const performInputBrokerCommission = (commission: string): Models.IAction<PERFORM_INPUT_BROKER_COMMISSION_PAYLOAD> => ({
    type: PERFORM_INPUT_BROKER_COMMISSION,
    payload: {
        commission: commission,
    },
})

export type PERFORM_INPUT_ARCHIVE_BILL_PAYLOAD = { bill: string | null }
export const performInputArchiveBill = (bill: string | null): Models.IAction<PERFORM_INPUT_ARCHIVE_BILL_PAYLOAD> => ({
    type: PERFORM_INPUT_ARCHIVE_BILL,
    payload: {
        bill: bill,
    },
})

export type PERFORM_INPUT_ARCHIVE_START_DATE_PAYLOAD = { startDate: Date | null }
export const performInputArchiveStartDate = (startDate: Date | null): Models.IAction<PERFORM_INPUT_ARCHIVE_START_DATE_PAYLOAD> => ({
    type: PERFORM_INPUT_ARCHIVE_START_DATE,
    payload: {
        startDate: startDate,
    },
})

export type PERFORM_INPUT_ARCHIVE_END_DATE_PAYLOAD = { endDate: Date | null }
export const performInputArchiveEndDate = (endDate: Date | null): Models.IAction<PERFORM_INPUT_ARCHIVE_END_DATE_PAYLOAD> => ({
    type: PERFORM_INPUT_ARCHIVE_END_DATE,
    payload: {
        endDate: endDate,
    },
})

export type PERFORM_ARCHIVE_PAYLOAD = { /** TYPING */ }
export const performArchive = (): Models.IAction<PERFORM_ARCHIVE_PAYLOAD> => ({
    type: PERFORM_ARCHIVE,
    payload: { /** DATA */ },
})

export type PERFORM_INPUT_CENT_FIX_PAYLOAD = { centFixType: Enums.CentFixType }
export const performInputCentFix = (centFixType: Enums.CentFixType): Models.IAction<PERFORM_INPUT_CENT_FIX_PAYLOAD> => ({
    type: PERFORM_INPUT_CENT_FIX,
    payload: {
        centFixType: centFixType,
    },
})

export type PERFORM_CONTAINER_INIT_PAYLOAD = { /** TYPING */ }
export const performContainerInit = (): Models.IAction<PERFORM_CONTAINER_INIT_PAYLOAD> => ({
    type: PERFORM_CONTAINER_INIT,
    payload: { /** DATA WHILE INITIAL */ },
})
