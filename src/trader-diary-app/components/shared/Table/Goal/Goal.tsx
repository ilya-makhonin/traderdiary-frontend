import React from 'react'

import {
    Loader,
    Text,
} from 'trader-diary-app'

import {
    GoalRow,
    EmptyGoalRow,
} from './GoalRow'

import {
    GoalProps,
    GoalDataItem,
} from '../type'

import { GoalStyles } from './GoalStyles'

const renderLoader = (props: GoalProps) => {
    return (
        <Loader
            type={'Default'}
            colorType={'Dark'}
            backgroundColor={'Nevada'}
            isAbsolute={true}
            isVisible={props.isDataLoading}
        />
    )
}

const renderHeader = (props: GoalProps): React.ReactElement => {
    const classes = GoalStyles()

    return (
        <div className={classes.headerContainer}>
            <div className={classes.headerStartDate}>
                <Text
                    type={'Roboto'}
                    sizeType={'Title'}
                    whiteSpace={'Normal'}
                    weightType={'Bold'}
                    color={'White'}
                >
                    Дата постановки
                </Text>
            </div>
            <div className={classes.headerGoal}>
                <Text
                    type={'Roboto'}
                    sizeType={'Title'}
                    whiteSpace={'Normal'}
                    weightType={'Bold'}
                    color={'White'}
                    align={'Center'}
                >
                    Цель
                </Text>
            </div>
            <div className={classes.headerComment}>
                <Text
                    type={'Roboto'}
                    sizeType={'Title'}
                    whiteSpace={'Normal'}
                    weightType={'Bold'}
                    color={'White'}
                    align={'Center'}
                >
                    Название цели
                </Text>
            </div>
            <div className={classes.headerFinishDate}>
                <Text
                    type={'Roboto'}
                    sizeType={'Title'}
                    whiteSpace={'Normal'}
                    weightType={'Bold'}
                    color={'White'}
                >
                    Предполагаемая дата выполнения
                </Text>
            </div>
            <div className={classes.headerOtherComment}>
                <Text
                    type={'Roboto'}
                    sizeType={'Title'}
                    whiteSpace={'Normal'}
                    weightType={'Bold'}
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
            { renderLoader(props) }
            { renderHeader(props) }
            <div
                className={classes.bodyContainer}
                onScroll={(event: React.UIEvent<HTMLDivElement, UIEvent>) => {
                    const scrollTop = event.currentTarget.scrollTop
                    const scrollHeight = event.currentTarget.scrollHeight
                    const elementHeight = event.currentTarget.getBoundingClientRect().height

                    if (Math.floor(scrollHeight - elementHeight) === Math.floor(scrollTop)) {
                        if (!props.isDataLoading) {
                            props.getNewData()
                        }
                    }

                }}
            >
                <EmptyGoalRow onChange={props.onNewRowChange} />
                {
                    props.dataList.map((value: GoalDataItem, index: number) => {
                        return (
                            <GoalRow
                                id={value.id}
                                startDate={value.startDate}
                                title={value.title}
                                text={value.text}
                                endDate={value.endDate}
                                commentTitle={value.commentTitle}
                                comment={value.comment}
                                fileInfoList={value.fileInfoList}
                                isColor={index % 2 !== 0}
                                key={`${value.id}`}
                                onChange={props.onChange}
                                onGetFile={props.onGetFile}
                                onFileLoad={props.onFileLoad}
                                onFileDelete={props.onFileDelete}
                            />
                        )
                    })
                }
            </div>
        </div>
    )
}
