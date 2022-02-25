import React from 'react'
import moment from 'moment'

import {
    Input,
    Text,
    Uploader,
} from 'trader-diary-app'

import { Input as TableInput } from '../Input/Input'

import { WatchRowProps } from '../type'

import { WatchRowStyles } from './WatchStyles'

interface IState {
    date: Date,
    tiker: string,
    comment: string,
    fileList: FileList | null,
}

export const WatchRow: React.FunctionComponent<WatchRowProps> = (props: WatchRowProps) => {
    const classes = WatchRowStyles({ isColor: props.isColor })
    const [state, setState] = React.useState<IState>({
        date: props.date,
        tiker: props.tiker,
        comment: props.comment,
        fileList: props.fileList,
    })

    return (
        <div className={classes.rowContainer}>
            <div className={classes.cellDate}>
                <Text
                    type={'Roboto'}
                    sizeType={'Caption'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'Black'}
                    align={'Center'}
                >
                    { moment(props.date).format('DD.MM.YYYY').toString() }
                </Text>
            </div>
            <div className={classes.cellTiker}>
                    <TableInput
                        type={'Default'}
                        value={state.tiker}
                        placeholder={''}
                        onChange={(value: string) => setState({ ...state, tiker: value })}
                        onFocus={() => null}
                        onBlur={() => null}
                    />
            </div>
            <div className={classes.cellComment}>
                <Input
                    type={'TextArea'}
                    value={state.comment}
                    placeholder={''}
                    label={null}
                    onChange={(value: string) => setState({ ...state, comment: value })}
                    isError={false}
                    checkError={() => null}
                />
            </div>
            <div className={classes.cellFile}>
                <Uploader
                    type={'Table'}
                    onSubmit={() => null}
                />
            </div>
        </div>
    )
}
