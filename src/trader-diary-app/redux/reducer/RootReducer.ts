/**
 * Root Reducer of Watering App module.
 *
 * @author Makhonin I.V.
 */

import {combineReducers, Reducer} from 'redux'

import { State } from 'trader-diary-app'

import reducerAllMashines from './ReducerAllMashines'
import reducerAuthorization from './ReducerAuthorization'
import reducerMain from './ReducerMain'

const reducerRoot: Reducer<State.IRootState> = combineReducers<State.IRootState>({
    reducerAllMashines: reducerAllMashines,
    reducerAuthorization: reducerAuthorization,
    reducerMain: reducerMain,
})

export default reducerRoot
