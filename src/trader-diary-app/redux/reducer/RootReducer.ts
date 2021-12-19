/**
 * Root Reducer of Watering App module.
 *
 * @author Makhonin I.V.
 */

import {combineReducers, Reducer} from 'redux'

import { IRootState } from 'trader-diary-app'

import reducerAllMashines from './ReducerAllMashines'

const reducerRoot: Reducer<IRootState> = combineReducers<IRootState>({
    reducerAllMashines: reducerAllMashines,
})

export default reducerRoot
