import React from 'react'
import Redux from 'redux'

import {
    createStore,
    applyMiddleware,
} from 'redux'

import { createLogger } from 'redux-logger'
import { Provider } from 'react-redux'
import { composeWithDevTools } from 'redux-devtools-extension'
import { BrowserRouter } from 'react-router-dom'

import thunk from 'redux-thunk'

import { State } from 'trader-diary-app'
import { Config } from 'trader-diary-app'

import {
    ContainerWateringApp,
    RootReducer,
} from 'trader-diary-app'

import './App.css'

const getStore = (): Redux.Store<State.IRootState, Redux.AnyAction> => {
    const middleware: Redux.Middleware[] = [
        thunk,
    ]

    if (Config.getIsDevelopmentMode()) {
        middleware.push(createLogger())
    }

    const enhancer: Redux.StoreEnhancer<{ dispatch: unknown }, any> = Config.getIsDevelopmentMode()
        ? composeWithDevTools(applyMiddleware(...middleware))
        : applyMiddleware(...middleware)

    const storeResult: Redux.Store<State.IRootState, Redux.AnyAction> = createStore(
        RootReducer,
        enhancer,
    )

    return storeResult
}

const App = (): React.ReactElement<Element> => {
    const store: Redux.Store<State.IRootState, Redux.AnyAction> = getStore()

    return (
        <Provider store={store}>
            <BrowserRouter>
                <ContainerWateringApp containerName={'ContainerWateringApp'} />
            </BrowserRouter>
        </Provider>
    )
}

export default App
