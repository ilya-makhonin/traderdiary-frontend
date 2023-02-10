import React from 'react'
import moment from 'moment'

import {
    Button,
    Icon,
    PopoverPosition,
    Text,
    TextEditor,
    Modal,
} from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import { InputString } from '../Input/InputString/InputString'
import { InputDate } from '../Input/InputDate/InputDate'
import { TextArea } from '../Input/TextArea/TextArea'

import {
    GoalRowProps,
    EmptyGoalRowProps,
    FileItem,
} from '../type'

import { GoalRowStyles } from './GoalStyles'

interface IState {
    startDate: Date | null,
    title: string,
    text: string,
    endDate: Date | null,
    commentTitle: string,
    comment: string,
    fileList: FileItem[] | null,
    isOpenEditor: boolean,
}

interface INewRowState {
    startDate: Date,
    title: string,
    text: string,
    endDate: Date | null,
    commentTitle: string,
    comment: string,
    fileList: File[] | null,
    isOpenEditor: boolean,
}

const emptyNewRowInitialState: INewRowState = {
    startDate: new Date(),
    title: '',
    text: '',
    endDate: null,
    commentTitle: '',
    comment: '',
    fileList: null,
    isOpenEditor: false,
}

export const EmptyGoalRow: React.FunctionComponent<EmptyGoalRowProps> = (props: EmptyGoalRowProps) => {
    const classes = GoalRowStyles({ isColor: true })
    const [state, setState] = React.useState<INewRowState>({
        ...emptyNewRowInitialState,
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
                    { moment(state.startDate).format('DD.MM.YYYY').toString() }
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
                            color={state.title ? 'Black' : 'RegentGray'}
                        >
                            { state.title || 'Ваша цель' }
                        </Text>
                    )}
                    getPopover={(onClose: () => void) => (
                        <div style={{ width: 450, height: 250, }}>
                            <TextArea
                                type={'Default'}
                                value={state.title}
                                placeholder={'placeholder'}
                                onSave={(value: string) => {
                                    setState({ ...state, title: value })

                                    if (state.text && state.endDate && value) {
                                        props.onChange({
                                            title: value,
                                            text: state.text,
                                            commentTitle: state.commentTitle,
                                            comment: state.comment,
                                            endDate: state.endDate,
                                            fileList: state.fileList ? state.fileList : [],
                                        })

                                        setState({...emptyNewRowInitialState})
                                    }

                                    onClose()
                                }}
                                onFocus={() => null}
                                onBlur={() => null}
                            />
                        </div>
                    )}
                    isExtractTargetValue={true}
                    onClickLayout={(value: string) => setState({ ...state, title: value })}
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
                            color={state.text ? 'Black' : 'RegentGray'}
                        >
                            { state.text || 'Как цель будет называться?' }
                        </Text>
                    )}
                    getPopover={(onClose: () => void) => (
                        <div style={{ width: 450, height: 250, cursor: 'text' }}>
                            <TextArea
                                type={'Default'}
                                value={state.text}
                                placeholder={'placeholder'}
                                onSave={(value: string) => {
                                    setState({ ...state, text: value })

                                    if (state.title && state.endDate && value) {
                                        props.onChange({
                                            title: state.title,
                                            text: value,
                                            commentTitle: state.commentTitle,
                                            comment: state.comment,
                                            endDate: state.endDate,
                                            fileList: state.fileList ? state.fileList : [],
                                        })

                                        setState({...emptyNewRowInitialState})
                                    }

                                    onClose()
                                }}
                                onFocus={() => null}
                                onBlur={() => null}
                            />
                        </div>
                    )}
                    isExtractTargetValue={true}
                    onClickLayout={(value: string) => setState({ ...state, text: value })}
                />
            </div>
            <div className={classes.cellFinishDate}>
                <InputDate
                    type={'Default'}
                    isEnabled={true}
                    selectedDate={state.endDate}
                    onChange={(newDate: Date | null) => {
                        setState({ ...state, endDate: newDate })

                        if (state.title && state.text && newDate) {
                            props.onChange({
                                title: state.title,
                                text: state.text,
                                commentTitle: state.commentTitle,
                                comment: state.comment,
                                endDate: newDate,
                                fileList: state.fileList ? state.fileList : [],
                            })

                            setState({...emptyNewRowInitialState})
                        }
                    }}
                />
            </div>
            <div className={classes.cellOtherComment}>
            <div onClick={() => setState({ ...state, isOpenEditor: true })}>
                    <Text
                        type={'Roboto'}
                        sizeType={'SubTitle'}
                        whiteSpace={'PreWrap'}
                        weightType={'Regular'}
                        color={state.commentTitle ? 'Black' : 'RegentGray'}
                    >{
                        state.commentTitle || 'Комментарий'
                    }</Text>
                </div>
                <Modal
                    type={'Dark'}
                    isVisible={state.isOpenEditor}
                    onClickLayout={() => setState({ ...state, isOpenEditor: false })}
                >
                    <div style={{
                        width: '50%',
                        height: '50%',
                        minHeight: 480,
                        background: '#FFFFFF',
                        paddingLeft: 20,
                        paddingRight: 20,
                    }}>
                        <TextEditor
                            type={'Default'}
                            title={state.title}
                            data={state.comment}
                            panelOptionList={null}
                            onClose={() => setState({ ...state, isOpenEditor: false })}
                            onSave={(data: Models.ITextEditorExportData) => {
                                setState({
                                    ...state,
                                    commentTitle: data.title,
                                    comment: data.text,
                                    isOpenEditor: false,
                                })

                                if (state.title && state.text && state.endDate && data.title && data.text) {
                                    props.onChange({
                                        title: state.title,
                                        text: state.text,
                                        commentTitle: data.title,
                                        comment: data.text,
                                        endDate: state.endDate ? state.endDate : new Date(),
                                        fileList: state.fileList ? state.fileList : [],
                                    })

                                    setState({...emptyNewRowInitialState})
                                }
                            }}
                        />
                    </div>
                </Modal>
            </div>
            <div className={classes.closeCell} />
        </div>
    )
}

export const GoalRow: React.FunctionComponent<GoalRowProps> = (props: GoalRowProps) => {
    const classes = GoalRowStyles({ isColor: props.isColor })
    const [state, setState] = React.useState<IState>({
        startDate: props.startDate,
        title: props.title,
        text: props.text,
        endDate: props.endDate,
        commentTitle: props.commentTitle,
        comment: props.comment,
        fileList: props.fileInfoList,
        isOpenEditor: false,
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
                    { moment(props.startDate).format('DD.MM.YYYY').toString() }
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
                            { state.title }
                        </Text>
                    )}
                    getPopover={(onClose: () => void) => (
                        <div style={{ width: 450, height: 250, }}>
                            <TextArea
                                type={'Default'}
                                value={state.title}
                                placeholder={'placeholder'}
                                onSave={(value: string) => {
                                    setState({ ...state, title: value })
                                    if (state.text && state.endDate && value) {
                                        props.onChange({
                                            id: props.id,
                                            startDate: new Date(),
                                            title: value,
                                            text: state.text,
                                            commentTitle: state.commentTitle,
                                            comment: state.comment,
                                            endDate: state.endDate,
                                            fileList: state.fileList ? state.fileList.filter((item: FileItem) => {
                                                return item.id.length > 0
                                            }) : [],
                                            isNewRow: false,
                                            isDeleteRow: false
                                        })
                                    }

                                    onClose()
                                }}
                                onFocus={() => null}
                                onBlur={() => null}
                            />
                        </div>
                    )}
                    isExtractTargetValue={true}
                    onClickLayout={(value: string) => setState({ ...state, title: value })}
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
                            { state.text }
                        </Text>
                    )}
                    getPopover={(onClose: () => void) => (
                        <div style={{ width: 450, height: 250, cursor: 'text' }}>
                            <TextArea
                                type={'Default'}
                                value={state.text}
                                placeholder={'placeholder'}
                                onSave={(value: string) => {
                                    setState({ ...state, text: value })

                                    if (state.title && state.endDate && value) {
                                        props.onChange({
                                            id: props.id,
                                            startDate: new Date(),
                                            title: state.title,
                                            text: value,
                                            commentTitle: state.commentTitle,
                                            comment: state.comment,
                                            endDate: state.endDate,
                                            fileList: state.fileList ? state.fileList.filter((item: FileItem) => {
                                                return item.id.length > 0
                                            }) : [],
                                            isNewRow: false,
                                            isDeleteRow: false
                                        })
                                    }

                                    onClose()
                                }}
                                onFocus={() => null}
                                onBlur={() => null}
                            />
                        </div>
                    )}
                    isExtractTargetValue={true}
                    onClickLayout={(value: string) => setState({ ...state, text: value })}
                />
            </div>
            <div className={classes.cellFinishDate}>
                <InputDate
                    type={'Default'}
                    isEnabled={true}
                    selectedDate={state.endDate}
                    onChange={(newDate: Date | null) => {
                        setState({ ...state, endDate: newDate })

                        if (state.title && state.text && newDate) {
                            props.onChange({
                                id: props.id,
                                startDate: new Date(),
                                title: state.title,
                                text: state.text,
                                commentTitle: state.commentTitle,
                                comment: state.comment,
                                endDate: newDate,
                                fileList: state.fileList ? state.fileList.filter((item: FileItem) => {
                                    return item.id.length > 0
                                }) : [],
                                isNewRow: false,
                                isDeleteRow: false
                            })
                        }
                    }}
                />
            </div>
            <div className={classes.cellOtherComment}>
                <div onClick={() => setState({ ...state, isOpenEditor: true })}>
                    <Text
                        type={'Roboto'}
                        sizeType={'SubTitle'}
                        whiteSpace={'PreWrap'}
                        weightType={'Regular'}
                        color={state.commentTitle ? 'Black' : 'RegentGray'}
                    >{
                        state.commentTitle || 'Комментарий'
                    }</Text>
                </div>
                <Modal
                    type={'Dark'}
                    isVisible={state.isOpenEditor}
                    onClickLayout={() => setState({ ...state, isOpenEditor: false })}
                >
                    <div style={{
                        width: '50%',
                        height: '50%',
                        minHeight: 480,
                        background: '#FFFFFF',
                        paddingLeft: 20,
                        paddingRight: 20,
                    }}>
                        <TextEditor
                            type={'Default'}
                            title={state.commentTitle}
                            data={state.comment}
                            panelOptionList={null}
                            onClose={() => setState({ ...state, isOpenEditor: false })}
                            onSave={(data: Models.ITextEditorExportData) => {
                                setState({
                                    ...state,
                                    commentTitle: data.title,
                                    comment: data.text,
                                    isOpenEditor: false,
                                })

                                if (state.title && state.text && state.endDate && data.title && data.text) {
                                    props.onChange({
                                        id: props.id,
                                        startDate: new Date(),
                                        title: state.title,
                                        text: state.text,
                                        commentTitle: data.title,
                                        comment: data.text,
                                        endDate: state.endDate,
                                        fileList: state.fileList ? state.fileList.filter((item: FileItem) => {
                                            return item.id.length > 0
                                        }) : [],
                                        isNewRow: false,
                                        isDeleteRow: false,
                                    })
                                }
                            }}
                        />
                    </div>
                </Modal>
            </div>
            <div className={classes.closeCell}>
                <Button
                    type={'Icon'}
                    isEnabled={true}
                    isLoading={false}
                    onClick={() => {
                        props.onChange({
                            id: props.id,
                            startDate: new Date(),
                            title: '',
                            text: '',
                            commentTitle: '',
                            comment: '',
                            endDate: new Date(),
                            fileList: [],
                            isNewRow: false,
                            isDeleteRow: true,
                        })
                    }}
                >
                    <Icon
                        type={'Close'}
                        size={'Small'}
                    />
                </Button>
            </div>
        </div>
    )
}
