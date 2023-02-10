import React from 'react'

import {
    Loader,
    Text,
} from 'trader-diary-app'

import {
    LibraryRow,
    EmptyLibraryRow,
} from './LibraryRow'

import { LibraryProps, LibraryDataItem } from '../type'

import { LibraryStyles } from './LibraryStyles'

const renderLoader = (props: LibraryProps) => {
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

const renderHeader = (props: LibraryProps): React.ReactElement => {
    const classes = LibraryStyles()

    return (
        <div className={classes.headerContainer}>
            <div className={classes.headerLeftPart}>
                <div className={classes.headerBook}>
                    <Text
                        type={'Roboto'}
                        sizeType={'Title'}
                        whiteSpace={'Normal'}
                        weightType={'Bold'}
                        color={'White'}
                        align={'Center'}
                    >
                        Название книги
                    </Text>
                </div>
                <div className={classes.headerAuthor}>
                    <Text
                        type={'Roboto'}
                        sizeType={'Title'}
                        whiteSpace={'Normal'}
                        weightType={'Bold'}
                        color={'White'}
                        align={'Center'}
                    >
                        Автор
                    </Text>
                </div>
            </div>
            <div className={classes.headerRead}>
                <Text
                    type={'Roboto'}
                    sizeType={'Title'}
                    whiteSpace={'Normal'}
                    weightType={'Bold'}
                    color={'White'}
                    align={'Center'}
                >
                    Прочитано
                </Text>
            </div>
        </div>
    )
}

export const Library: React.FunctionComponent<LibraryProps> = (props: LibraryProps): React.ReactElement<LibraryProps> => {
    const classes = LibraryStyles()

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
                <EmptyLibraryRow onChange={props.onChange} />
                {
                    props.dataList.map((value: LibraryDataItem, index: number) => {
                        return (
                            <LibraryRow
                                id={value.id}
                                author={value.author}
                                title={value.title}
                                isRead={value.isRead}
                                isColor={index % 2 !== 0}
                                key={`${value.id}`}
                                onChange={props.onChange}
                            />
                        )
                    })
                }
            </div>
        </div>
    )
}
