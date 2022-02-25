import React from 'react'

import { Text } from 'trader-diary-app'

import { WatchRow } from './WatchRow'

import { WatchProps, WatchDataItem } from '../type'

import { WatchStyles } from './WatchStyles'

const renderHeader = (): React.ReactElement => {
    const classes = WatchStyles()

    return (
        <div className={classes.headerContainer}>
            <div className={classes.headerDate}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                >
                    Дата создания
                </Text>
            </div>
            <div className={classes.headerTiker}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                    align={'Center'}
                >
                    Тикер
                </Text>
            </div>
            <div className={classes.headerComment}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                    align={'Center'}
                >
                    Комментарии
                </Text>
            </div>
            <div className={classes.headerFile}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                    align={'Center'}
                >
                    Закреплённые документы
                </Text>
            </div>
        </div>
    )
}

export const Watch: React.FunctionComponent<WatchProps> = (props: WatchProps): React.ReactElement<WatchProps> => {
    const classes = WatchStyles()

    return (
        <div className={classes.container}>
            { renderHeader() }
            {
                props.dataList.map((value: WatchDataItem, index: number) => {
                    return (
                        <WatchRow
                            date={value.date}
                            tiker={value.tiker}
                            comment={value.comment}
                            fileList={value.fileList}
                            isColor={index % 2 !== 0}
                            key={`${value.id}`}
                        />
                    )
                })
            }
        </div>
    )
}
