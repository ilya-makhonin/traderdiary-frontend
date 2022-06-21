import React from 'react'
import moment from 'moment'

import { Text } from 'trader-diary-app'

import { Input } from '../Input/Input'

import { NoteRowProps } from '../type'

import { NoteRowStyles } from './NoteStyles'

interface IState {
    note: string,
}

export const NoteRow: React.FunctionComponent<NoteRowProps> = (props: NoteRowProps) => {
    const classes = NoteRowStyles({ isColor: props.isColor })
    const [state, setState] = React.useState<IState>({
        note: props.noteText,
    })

    return (
        <div className={classes.rowContainer}>
            <div className={classes.dateCell}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'PreWrap'}
                    weightType={'Regular'}
                    color={'Black'}
                >{
                    moment(props.date).format('DD.MM.YYYY').toString()
                }</Text>
            </div>
            <div className={classes.noteCell}>
                <Input
                    type={'Default'}
                    value={state.note}
                    placeholder={''}
                    onChange={(value: string) => setState({ note: value })}
                    onFocus={() => null}
                    onBlur={() => null}
                />
            </div>
        </div>
    )
}
