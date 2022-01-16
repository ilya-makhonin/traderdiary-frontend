import React from 'react'

import { Text } from 'trader-diary-app'

import { LibraryRow } from './LibraryRow'

import { LibraryProps, LibraryDataItem } from '../type'

import { LibraryStyles } from './LibraryStyles'

const renderHeader = (): React.ReactElement => {
    const classes = LibraryStyles()

    return (
        <div className={classes.headerContainer}>
            <div className={classes.headerLeftPart}>
                <div className={classes.headerBook}>
                    <Text
                        type={'Roboto'}
                        sizeType={'SubTitle'}
                        whiteSpace={'Normal'}
                        weightType={'Regular'}
                        color={'White'}
                        align={'Center'}
                    >
                        Название книги
                    </Text>
                </div>
                <div className={classes.headerAuthor}>
                    <Text
                        type={'Roboto'}
                        sizeType={'SubTitle'}
                        whiteSpace={'Normal'}
                        weightType={'Regular'}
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
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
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
            { renderHeader() }
            {
                props.dataList.map((value: LibraryDataItem, index: number) => {
                    return (
                        <LibraryRow
                            author={value.author}
                            title={value.title}
                            isRead={value.isRead}
                            isColor={index % 2 !== 0}
                            key={`${value.id}`}
                        />
                    )
                })
            }
        </div>
    )
}
