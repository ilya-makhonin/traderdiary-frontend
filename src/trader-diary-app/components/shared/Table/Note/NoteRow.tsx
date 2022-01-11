import React from 'react'
import moment from 'moment'

import { Input } from '../Input/Input'

import NoteRowStyles from './NoteStyles'

export type NoteRowProps = {
    isColor: boolean,
    date: Date,
    note: string,
}

interface IState {
    note: string,
}

export const NoteRow: React.FunctionComponent<NoteRowProps> = (props: NoteRowProps) => {
    const classes = NoteRowStyles({ isColor: props.isColor })
    const [state, setState] = React.useState<IState>({
        note: props.note,
    })

    return (
        <div className={classes.rowContainer}>
            <div className={classes.dateCell}>
                { moment(props.date).format('DD.MM.YYYY').toString() }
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
