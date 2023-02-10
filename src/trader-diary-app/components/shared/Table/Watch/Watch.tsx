import React from 'react'

import {
    Loader,
    Text,
} from 'trader-diary-app'

import {
    WatchRow,
    EmptyWatchRow,
} from './WatchRow'

import {
    WatchProps,
    WatchDataItem,
} from '../type'

import { WatchStyles } from './WatchStyles'

const renderLoader = (props: WatchProps) => {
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

const renderHeader = (props: WatchProps): React.ReactElement => {
    const classes = WatchStyles()

    return (
        <div className={classes.headerContainer}>
            <div className={classes.headerDate}>
                <Text
                    type={'Roboto'}
                    sizeType={'Title'}
                    whiteSpace={'Normal'}
                    weightType={'Bold'}
                    color={'White'}
                >
                    Дата создания
                </Text>
            </div>
            <div className={classes.headerTiker}>
                <Text
                    type={'Roboto'}
                    sizeType={'Title'}
                    whiteSpace={'Normal'}
                    weightType={'Bold'}
                    color={'White'}
                    align={'Center'}
                >
                    Тикер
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
                    Комментарии
                </Text>
            </div>
            <div className={classes.headerFile}>
                <Text
                    type={'Roboto'}
                    sizeType={'Title'}
                    whiteSpace={'Normal'}
                    weightType={'Bold'}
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
                <EmptyWatchRow onChange={props.onNewRowChange} />
                {
                    props.dataList.map((value: WatchDataItem, index: number) => {
                        return (
                            <WatchRow
                                id={value.id}
                                date={value.date}
                                tiker={value.tiker}
                                commentTitle={value.commentTitle}
                                comment={value.comment}
                                fileList={value.fileInfoList}
                                isColor={index % 2 !== 0}
                                key={`${value.id}-${value.fileInfoList?.length}`}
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
