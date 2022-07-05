import React from 'react'
import moment from 'moment'

import {
    PopoverPosition,
    Text,
} from 'trader-diary-app'

import { InputDate } from '../Input/InputDate/InputDate'
import { TextArea } from '../Input/TextArea/TextArea'

import {
    GoalRowProps,
    EmptyGoalRowProps,
} from '../type'

import { GoalRowStyles } from './GoalStyles'

interface IState {
    goalText: string,
    comment: string,
    finishDate: Date | null,
    otherComment: string,
}

export const EmptyGoalRow: React.FunctionComponent<EmptyGoalRowProps> = (props: EmptyGoalRowProps) => {
    const classes = GoalRowStyles({ isColor: props.isColor })
    const [state, setState] = React.useState<IState>({
        goalText: '',
        comment: '',
        finishDate: null,
        otherComment: '',
    })

    return (
        <div className={classes.rowContainer}>
            <div className={classes.cellStartDate}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'PreWrap'}
                    weightType={'Regular'}
                    color={'RegentGray'}
                    align={'Center'}
                >
                    { moment(new Date()).format('DD.MM.YYYY').toString() }
                </Text>
            </div>
            <div className={classes.cellGoal}>
                <PopoverPosition
                    type={'Default'}
                    getTarget={() => (
                        <Text
                            type={'Roboto'}
                            sizeType={'SubTitle'}
                            whiteSpace={'PreWrap'}
                            weightType={'Regular'}
                            color={state.goalText ? 'Black' : 'RegentGray'}
                        >
                            { state.goalText || 'Ваша цель' }
                        </Text>
                    )}
                    getPopover={(onClose: () => void) => (
                        <div style={{ width: 450, height: 250, }}>
                            <TextArea
                                type={'Default'}
                                value={state.goalText}
                                placeholder={'placeholder'}
                                onSave={(value: string) => {
                                    setState({ ...state, goalText: value })
                                    onClose()
                                }}
                                onFocus={() => null}
                                onBlur={() => null}
                            />
                        </div>
                    )}
                    isExtractTargetValue={true}
                    onClickLayout={(value: string) => setState({ ...state, goalText: value })}
                />
            </div>
            <div className={classes.cellComment}>
                <PopoverPosition
                    type={'Default'}
                    getTarget={() => (
                        <Text
                            type={'Roboto'}
                            sizeType={'SubTitle'}
                            whiteSpace={'PreWrap'}
                            weightType={'Regular'}
                            color={state.comment ? 'Black' : 'RegentGray'}
                        >
                            { state.comment || 'Как цель будет называться?' }
                        </Text>
                    )}
                    getPopover={(onClose: () => void) => (
                        <div style={{ width: 450, height: 250, cursor: 'text' }}>
                            <TextArea
                                type={'Default'}
                                value={state.comment}
                                placeholder={'placeholder'}
                                onSave={(value: string) => {
                                    setState({ ...state, comment: value })
                                    onClose()
                                }}
                                onFocus={() => null}
                                onBlur={() => null}
                            />
                        </div>
                    )}
                    isExtractTargetValue={true}
                    onClickLayout={(value: string) => setState({ ...state, comment: value })}
                />
            </div>
            <div className={classes.cellFinishDate}>
                <InputDate
                    type={'Default'}
                    isEnabled={true}
                    selectedDate={state.finishDate}
                    onChange={(newDate: Date | null) => setState({ ...state, finishDate: newDate })}
                />
            </div>
            <div className={classes.cellOtherComment}>
                <PopoverPosition
                    type={'Default'}
                    getTarget={() => (
                        <Text
                            type={'Roboto'}
                            sizeType={'SubTitle'}
                            whiteSpace={'PreWrap'}
                            weightType={'Regular'}
                            color={state.otherComment ? 'Black' : 'RegentGray'}
                        >
                            { state.otherComment || 'Комментарий' }
                        </Text>
                    )}
                    getPopover={(onClose: () => void) => (
                        <div style={{ width: 450, height: 250, }}>
                            <TextArea
                                type={'Default'}
                                value={state.otherComment}
                                placeholder={'placeholder'}
                                onSave={(value: string) => {
                                    setState({ ...state, otherComment: value })
                                    onClose()
                                }}
                                onFocus={() => null}
                                onBlur={() => null}
                            />
                        </div>
                    )}
                    isExtractTargetValue={true}
                    onClickLayout={(value: string) => setState({ ...state, otherComment: value })}
                />
            </div>
        </div>
    )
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
                    sizeType={'SubTitle'}
                    whiteSpace={'PreWrap'}
                    weightType={'Regular'}
                    color={'Black'}
                    align={'Center'}
                >
                    { moment(props.date).format('DD.MM.YYYY').toString() }
                </Text>
            </div>
            <div className={classes.cellGoal}>
                <PopoverPosition
                    type={'Default'}
                    getTarget={() => (
                        <Text
                            type={'Roboto'}
                            sizeType={'SubTitle'}
                            whiteSpace={'PreWrap'}
                            weightType={'Regular'}
                            color={'Black'}
                        >
                            { state.goalText }
                        </Text>
                    )}
                    getPopover={(onClose: () => void) => (
                        <div style={{ width: 450, height: 250, }}>
                            <TextArea
                                type={'Default'}
                                value={state.goalText}
                                placeholder={'placeholder'}
                                onSave={(value: string) => {
                                    setState({ ...state, goalText: value })
                                    onClose()
                                }}
                                onFocus={() => null}
                                onBlur={() => null}
                            />
                        </div>
                    )}
                    isExtractTargetValue={true}
                    onClickLayout={(value: string) => setState({ ...state, goalText: value })}
                />
            </div>
            <div className={classes.cellComment}>
                <PopoverPosition
                    type={'Default'}
                    getTarget={() => (
                        <Text
                            type={'Roboto'}
                            sizeType={'SubTitle'}
                            whiteSpace={'PreWrap'}
                            weightType={'Regular'}
                            color={'Black'}
                        >
                            { state.comment }
                        </Text>
                    )}
                    getPopover={(onClose: () => void) => (
                        <div style={{ width: 450, height: 250, cursor: 'text' }}>
                            <TextArea
                                type={'Default'}
                                value={state.comment}
                                placeholder={'placeholder'}
                                onSave={(value: string) => {
                                    setState({ ...state, comment: value })
                                    onClose()
                                }}
                                onFocus={() => null}
                                onBlur={() => null}
                            />
                        </div>
                    )}
                    isExtractTargetValue={true}
                    onClickLayout={(value: string) => setState({ ...state, comment: value })}
                />
            </div>
            <div className={classes.cellFinishDate}>
                <InputDate
                    type={'Default'}
                    isEnabled={true}
                    selectedDate={state.finishDate}
                    onChange={(newDate: Date | null) => setState({ ...state, finishDate: newDate })}
                />
            </div>
            <div className={classes.cellOtherComment}>
                <PopoverPosition
                    type={'Default'}
                    getTarget={() => (
                        <Text
                            type={'Roboto'}
                            sizeType={'SubTitle'}
                            whiteSpace={'PreWrap'}
                            weightType={'Regular'}
                            color={'Black'}
                        >
                            { state.otherComment }
                        </Text>
                    )}
                    getPopover={(onClose: () => void) => (
                        <div style={{ width: 450, height: 250, }}>
                            <TextArea
                                type={'Default'}
                                value={state.otherComment}
                                placeholder={'placeholder'}
                                onSave={(value: string) => {
                                    setState({ ...state, otherComment: value })
                                    onClose()
                                }}
                                onFocus={() => null}
                                onBlur={() => null}
                            />
                        </div>
                    )}
                    isExtractTargetValue={true}
                    onClickLayout={(value: string) => setState({ ...state, otherComment: value })}
                />
            </div>
        </div>
    )
}
