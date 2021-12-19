import React from 'react'
import Redux from 'redux'

import {
    createStore,
    applyMiddleware,
} from 'redux'

import { createLogger } from 'redux-logger'
import { Provider } from 'react-redux'
import { composeWithDevTools } from 'redux-devtools-extension'
import thunk from 'redux-thunk'

import { Models as ModelsApp } from 'trader-diary-app'
import { /** import container */ } from 'trader-diary-app'

import { Config } from 'trader-diary-app'

import './App.css'

const getStore = (): Redux.Store<ModelsApp.IRootState, Redux.AnyAction> => {
    const middleware: Redux.Middleware[] = [
        thunk,
    ]

    if (Config.getIsDevelopmentMode()) {
        middleware.push(createLogger())
    }

    const enhancer: Redux.StoreEnhancer<{ dispatch: unknown }, any> = Config.getIsDevelopmentMode()
        ? composeWithDevTools(applyMiddleware(...middleware))
        : applyMiddleware(...middleware)

    const storeResult: Redux.Store<ModelsApp.IRootState, Redux.AnyAction> = createStore(
        RootReducer,
        enhancer,
    )

    return storeResult
}

const App = (): React.ReactElement<Element> => {
    const store: Redux.Store<ModelsApp.IRootState, Redux.AnyAction> = getStore()

    return (
        <Provider store={store}>
            <ContainerWateringApp containerName={'ContainerWateringApp'} />
        </Provider>
    )
}

export default App
