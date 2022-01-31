import React from 'react'
import moment from 'moment'

import {
    Datepicker,
    Input,
    Text,
} from 'trader-diary-app'

import { Input as TableInput } from '../Input/Input'

import { GoalRowProps } from '../type'

import { GoalRowStyles } from './GoalStyles'

interface IState {
    goalText: string,
    comment: string,
    finishDate: Date | null,
    otherComment: string,
}

export const GoalRow: React.FunctionComponent<GoalRowProps> = (props: GoalRowProps) => {
    const classes = GoalRowStyles({ isColor: props.isColor })
    const [state, setState] = React.useState<IState>({
        goalText: props.goalText,
        comment: props.comment,
        finishDate: props.finishDate,
        otherComment: props.otherComment,
    })

    return (
        <div className={classes.rowContainer}>
            <div className={classes.cellStartDate}>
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
            <div className={classes.cellGoal}>
                <Input
                    type={'TextArea'}
                    value={state.goalText}
                    placeholder={''}
                    label={null}
                    onChange={(value: string) => setState({ ...state, goalText: value })}
                    isError={false}
                    checkError={() => null}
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
            <div className={classes.cellFinishDate}>
                <Datepicker
                    type={'Default'}
                    isEnabled={true}
                    selectedDate={state.finishDate}
                    onChange={(newDate: Date | null) => setState({ ...state, finishDate: newDate })}
                />
            </div>
            <div className={classes.cellOtherComment}>
                <Input
                    type={'TextArea'}
                    value={state.otherComment}
                    placeholder={''}
                    label={null}
                    onChange={(value: string) => setState({ ...state, otherComment: value })}
                    isError={false}
                    checkError={() => null}
                />
            </div>
        </div>
    )
}
