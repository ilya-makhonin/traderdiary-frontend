/**
 * Root Reducer of Trader Diary App module.
 *
 * @author Makhonin I.V.
 */

import {combineReducers, Reducer} from 'redux'

import { State } from 'trader-diary-app'

import reducerAuthorization from './ReducerAuthorization'
import reducerMain from './ReducerMain'
import reducerNote from './ReducerNote'
import reducerLibrary from './ReducerLibrary'
import reducerGoal from './ReducerGoal'
import reducerWatch from './ReducerWatch'
import reducerBill from './ReducerBill'
import reducerBillArchive from './ReducerBillArchive'
import reducerSettings from './ReducerSettings'
import reducerStatistic from './ReducerStatistic'

const reducerRoot: Reducer<State.IRootState> = combineReducers<State.IRootState>({
    reducerAuthorization: reducerAuthorization,
    reducerMain: reducerMain,
    reducerNote: reducerNote,
    reducerLibrary: reducerLibrary,
    reducerGoal: reducerGoal,
    reducerWatch: reducerWatch,
    reducerSettings: reducerSettings,
    reducerStatistic: reducerStatistic,
    reducerBill: reducerBill,
    reducerBillArchive: reducerBillArchive,
})

export default reducerRoot
