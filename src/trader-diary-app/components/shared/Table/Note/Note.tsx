import React from 'react'

import { Text } from 'trader-diary-app'

import { NoteRow } from './NoteRow'

import { NoteProps, NoteDataItem } from '../type'

import { NoteStyles } from './NoteStyles'

const renderHeader = (): React.ReactElement => {
    const classes = NoteStyles()

    return (
        <div className={classes.headerContainer}>
            <div className={classes.headerDate}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                    align={'Center'}
                >
                    Дата последнего изменения
                </Text>
            </div>
            <div className={classes.headerTitle}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                    align={'Center'}
                >
                    Оглавление
                </Text>
            </div>
        </div>
    )
}

export const Note: React.FunctionComponent<NoteProps> = (props: NoteProps): React.ReactElement<NoteProps> => {
    const classes = NoteStyles()

    return (
        <div className={classes.container}>
            { renderHeader() }
            {
                props.dataList.map((value: NoteDataItem, index: number) => {
                    return (
                        <NoteRow
                            date={value.date}
                            noteText={value.noteText}
                            isColor={index % 2 !== 0}
                            key={`${value.id}`}
                        />
                    )
                })
            }
        </div>
    )
}
