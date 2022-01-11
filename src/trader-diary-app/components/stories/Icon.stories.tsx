import React from 'react'

import { Enums } from 'trader-diary-enums'

import { defaultValues } from '../../common/DefaultValues'
import Icon from '../shared/Icon/Icon'

export default { title: 'Icon' }

interface IState {
    size: Enums.IconSizeType,
}

export const IconMock: React.FunctionComponent = (): React.ReactElement<Element> => {
    let [state, setState] = React.useState<IState>({
        size: 'Large'
    })

    return (
        <div
            style={{
                height: '90vh',
                background: 'lightgray',
                boxSizing: 'border-box',
                paddingTop: 10,
            }}
        >
            <div
                style={{
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    marginBottom: 10,
                }}
            >
                {
                    defaultValues.IconSizeTypeList.map((item: Enums.IconSizeType, index: number): React.ReactElement<Element> => {
                        return (
                            <button
                                key={`Icon-Component-${item}-${index}-Button`}
                                value={item}
                                onClick={() => setState({size: item})}
                            >{ item }</button>
                        )
                    })
                }
            </div>
            <div
                style={{
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'flex-start',
                    flexWrap: 'wrap',
                    paddingLeft: 8,
                    paddingRight: 8,
                }}
            >
                {
                    defaultValues.IconTypeList.map((item: Enums.IconType, index: number): React.ReactElement<Element> => {
                        return (
                            <div
                                key={`Icon-Component-${item}-${index}-Container`}
                                style={{
                                    marginRight: 10,
                                }}
                            >
                                <Icon
                                    type={item}
                                    size={state.size}
                                    rotate={0}
                                    key={`Icon-Component-${item}-${index}`}
                                />
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}
