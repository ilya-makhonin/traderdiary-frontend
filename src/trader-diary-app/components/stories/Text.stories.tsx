import React from 'react'

import { Enums } from 'trader-diary-enums'

import * as util from '../../common/Util'

import { defaultValues } from '../../models/Models'
import Text from '../shared/Text/Text'

export default { title: 'Text' }

interface IState {
    type: Enums.TextType,
    whiteSpace: Enums.TextWrapType,
}

export const TextMock: React.FunctionComponent = (): React.ReactElement<Element> => {
    let [state, setState] = React.useState<IState>({
        type: 'Roboto',
        whiteSpace: 'Normal',
    })

    const title: string = 'Text-Component'

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
            }}
        >
            <div
                style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}
            >
                {
                    defaultValues.TextTypeList.map((value: Enums.TextType, index: number): React.ReactElement<Element> => {
                        return (
                            <button
                               key={`${title}-${value}-${index}-Button`}
                               onClick={() => setState({ ...state, type: value })}
                               style={{
                                   border: state.type === value ? '1px solid red' : '1px solid black',
                               }}
                            >
                                { value }
                            </button>
                        )
                    })
                }
            </div>
            <div
                style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}
            >
                {
                    defaultValues.TextWrapTypeList.map((value: Enums.TextWrapType, index: number): React.ReactElement<Element> => {
                        return (
                            <button
                               key={`${title}-${value}-${index}-Button`}
                               onClick={() => setState({ ...state, whiteSpace: value })}
                               style={{
                                   border: state.whiteSpace === value ? '1px solid red' : '1px solid black',
                               }}
                            >
                                { value }
                            </button>
                        )
                    })
                }
            </div>
            {
                defaultValues.TextSizeList.map((item: Enums.TextSizeType, index: number): React.ReactElement<Element> => {
                    return (
                        <div
                            key={`${title}-${item}-${index}-Container`}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                flexWrap: 'wrap',
                                borderBottom: '1px solid black',
                                marginTop: 8,
                                marginBottom: 8,
                            }}
                        >
                            <div style={{ width: '100%' }} >{ item }</div>
                            {
                                defaultValues.TextWeightTypeList.map((itemWeight: Enums.TextWeightType, indexWeight: number): React.ReactElement<Element> => {
                                    return (
                                        <div
                                            key={`${title}-${item}-${index}-${itemWeight}-${indexWeight}-Container`}
                                            style={{
                                                marginTop: 0,
                                                padding: '0 10px',
                                            }}
                                        >
                                            <Text
                                                type={state.type}
                                                sizeType={item}
                                                weightType={itemWeight}
                                                title={`[${item}\n${itemWeight}]`}
                                                color={'Black'}
                                                align={'Left'}
                                                whiteSpace={state.whiteSpace}
                                                key={`${title}-${item}-${index}-${itemWeight}-${indexWeight}`}
                                            />
                                        </div>
                                    )
                                })
                            }
                        </div>
                    )
                })
            }
        </div>
    )
}
