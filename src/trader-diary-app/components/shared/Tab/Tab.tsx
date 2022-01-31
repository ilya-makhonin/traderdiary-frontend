import React from 'react'

import { Text } from 'trader-diary-app'
import { Models } from 'trader-diary-models'

import TabStyles from './TabStyles'

const renderDefault = <T, /** Comma for correct parsing JSX */>(props: Models.ITabProps<T>): React.ReactElement<Models.ITabProps<T>> => {
    const classes = TabStyles()

    return (
        <div className={classes.container}>
            {
                props.dataList.map((value: Models.ITabItem<T>, index: number) => {
                    return (
                        <div
                            className={classes.containerItem}
                            key={`Tab-RenderDefault-Item-${JSON.stringify(value)}-${index}`}
                            onClick={() => props.onChange(value)}
                        >
                            <Text
                                type={'Roboto'}
                                sizeType={'SubTitle'}
                                weightType={'Regular'}
                                color={props.inputValue.value === value.value ? 'Denim' : 'Nevada'}
                                whiteSpace={'Normal'}
                                align={'Center'}
                            >
                                { value.title }
                            </Text>
                        </div>
                    )
                })
            }
        </div>
    )
}

const Tab = <T, >(props: Models.ITabProps<T>): React.ReactElement<Models.ITabProps<T>> => {
    switch (props.type) {
        case 'Default':
            return renderDefault<T>(props)
        default:
            return renderDefault<T>(props)
    }
}

export default Tab
