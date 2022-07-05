import React from 'react'

import {
    Loader,
    Text,
} from 'trader-diary-app'

import { NoteRow, EmptyNoteRow } from './NoteRow'

import { NoteProps, NoteDataItem } from '../type'

import { NoteStyles } from './NoteStyles'

const renderLoader = (props: NoteProps) => {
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

const renderHeader = (props: NoteProps): React.ReactElement => {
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
                { /** TODO - Filter */ }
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
                { /** TODO - Filter */ }
            </div>
        </div>
    )
}

export const Note: React.FunctionComponent<NoteProps> = (props: NoteProps): React.ReactElement<NoteProps> => {
    const classes = NoteStyles()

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
                <EmptyNoteRow
                    isColor={true}
                    onChange={props.onChange}
                />
                {
                    props.dataList.map((value: NoteDataItem, index: number) => {
                        return (
                            <NoteRow
                                id={value.id}
                                date={value.date}
                                noteText={value.noteText}
                                isColor={index % 2 !== 0}
                                key={`${value.id}-${index}`}
                                onChange={props.onChange}
                            />
                        )
                    })
                }
            </div>
        </div>
    )
}
