import React from 'react'
import moment from 'moment'

import { Text } from 'trader-diary-app'

import { Input } from '../Input/Input'
import { NoteRow } from './NoteRow'

import { NoteProps, NoteDataItem } from '../type'

import { NoteStyles } from './NoteStyles'

interface IState {
    isSorted: boolean,
    dataList: NoteDataItem[],
}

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
    const [state, setState] = React.useState<IState>({
        dataList: props.dataList,
        isSorted: false,
    })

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
