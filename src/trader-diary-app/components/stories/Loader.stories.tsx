import React from 'react'

import { Enums } from 'trader-diary-enums'

import Loader from '../shared/Loader/Loader'

import { defaultValues } from '../../common/DefaultValues'

export default { title: 'Loader' }

interface IState {
    isVisible: boolean,
}

export const LoaderMock: React.FunctionComponent = (): React.ReactElement<Element> => {
    let [state, setState] = React.useState<IState>({
        isVisible: true,
    })

    return (
        <div
            style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
            }}
        >
            <div
                style={{
                    width: '100%',
                    marginBottom: 10,
                }}
            >
                <button
                    onClick={() => setState({ isVisible: !state.isVisible })}
                >
                    { state.isVisible ? 'visible' : 'invisible' }
                </button>
            </div>
            {
                defaultValues.LoaderTypeList.map((item: Enums.LoaderType, index: number): React.ReactElement<Element> => {
                    return (
                        <div
                           style={{
                               position: 'relative',
                               width: '80%',
                               height: '40vh',
                               backgroundColor: item === 'Default' ? 'white' : 'black',
                               border: '1px solid black',
                               borderRadius: 16,
                               marginBottom: 10,
                               zIndex: 1,
                           }}
                           key={`Loader-Component-${item}-${index}-Container`}
                        >
                            <Loader
                                type={item}
                                isVisible={state.isVisible}
                                key={`Loader-Component-${item}-${index}-Loader`}
                            />
                        </div>
                    )
                })
            }
        </div>
    )
}
