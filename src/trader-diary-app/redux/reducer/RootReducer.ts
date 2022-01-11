/**
 * Root Reducer of Trader Diary App module.
 *
 * @author Makhonin I.V.
 */

import {combineReducers, Reducer} from 'redux'

import { State } from 'trader-diary-app'

import reducerAllMashines from './ReducerAllMashines'
import reducerAuthorization from './ReducerAuthorization'
import reducerMain from './ReducerMain'
import reducerNote from './ReducerNote'
import reducerLibrary from './ReducerLibrary'
import reducerGoal from './ReducerGoal'
import reducerWatch from './ReducerWatch'

const reducerRoot: Reducer<State.IRootState> = combineReducers<State.IRootState>({
    reducerAllMashines: reducerAllMashines,
    reducerAuthorization: reducerAuthorization,
    reducerMain: reducerMain,
    reducerNote: reducerNote,
    reducerLibrary: reducerLibrary,
    reducerGoal: reducerGoal,
    reducerWatch: reducerWatch,
})

export default reducerRoot
