import React from 'react'

import { Text } from 'trader-diary-app'

import { GoalRow } from './GoalRow'

import { GoalProps, GoalDataItem } from '../type'

import { GoalStyles } from './GoalStyles'

const renderHeader = (): React.ReactElement => {
    const classes = GoalStyles()

    return (
        <div className={classes.headerContainer}>
            <div className={classes.headerStartDate}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                >
                    Дата постановки
                </Text>
            </div>
            <div className={classes.headerGoal}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                    align={'Center'}
                >
                    Цель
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
                    Название цели
                </Text>
            </div>
            <div className={classes.headerFinishDate}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                    align={'Center'}
                >
                    Предполагаемая дата выполнения
                </Text>
            </div>
            <div className={classes.headerOtherComment}>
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
        </div>
    )
}

export const Goal: React.FunctionComponent<GoalProps> = (props: GoalProps): React.ReactElement<GoalProps> => {
    const classes = GoalStyles()

    return (
        <div className={classes.container}>
            { renderHeader() }
            {
                props.dataList.map((value: GoalDataItem, index: number) => {
                    return (
                        <GoalRow
                            date={value.date}
                            goalText={value.goalText}
                            comment={value.comment}
                            finishDate={value.finishDate}
                            otherComment={value.otherComment}
                            isColor={index % 2 !== 0}
                            key={`${value.id}`}
                        />
                    )
                })
            }
        </div>
    )
}
