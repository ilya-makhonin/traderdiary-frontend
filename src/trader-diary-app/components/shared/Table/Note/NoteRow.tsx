import React from 'react'
import moment from 'moment'

import {
    Button,
    Icon,
    Modal,
    Text,
    TextEditor,
} from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import { TextArea } from '../Input/TextArea/TextArea'
import { InputString } from '../Input/InputString/InputString'

import {
    NoteRowProps,
    EmptyNoteRowProps,
    FileItem,
} from '../type'

import { NoteRowStyles } from './NoteStyles'

interface IState {
    isOpenEditor: boolean,
    title: string,
    comment: string,
    fileList: FileItem[] | null,
}

interface INewRowState {
    isOpenEditor: boolean,
    title: string,
    comment: string,
    fileList: File[] | null,
}

export const EmptyNoteRow: React.FunctionComponent<EmptyNoteRowProps> = (props: EmptyNoteRowProps) => {
    const classes = NoteRowStyles({ isColor: true })
    const [state, setState] = React.useState<INewRowState>({
        isOpenEditor: false,
        title: '',
        comment: '',
        fileList: null
    })

    return (
        <div className={classes.rowContainer}>
            <div className={classes.dateCell}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'PreWrap'}
                    weightType={'Regular'}
                    color={'RegentGray'}
                >{
                    moment(new Date()).format('DD.MM.YYYY').toString()
                }</Text>
            </div>
            <div className={classes.noteCell}>
                <div onClick={() => setState({ ...state, isOpenEditor: true })}>
                    <Text
                        type={'Roboto'}
                        sizeType={'SubTitle'}
                        whiteSpace={'PreWrap'}
                        weightType={'Regular'}
                        color={'RegentGray'}
                    >Ваша заметка</Text>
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
                                if (data.title && data.text) {
                                    props.onChange({
                                        title: data.title,
                                        comment: data.text,
                                        fileList: state.fileList ? state.fileList : [],
                                    })

                                    setState({
                                        ...state,
                                        title: '',
                                        comment: '',
                                        fileList: null,
                                        isOpenEditor: false,
                                    })
                                }
                            }}
                        />
                    </div>
                </Modal>
            </div>
        </div>
    )
}

export const NoteRow: React.FunctionComponent<NoteRowProps> = (props: NoteRowProps) => {
    const classes = NoteRowStyles({ isColor: props.isColor })
    const [state, setState] = React.useState<IState>({
        isOpenEditor: false,
        title: props.title,
        comment: props.comment,
        fileList: props.fileList,
    })

    React.useEffect(() => {
        setState({
            ...state,
            title: props.title,
            comment: props.comment,
            fileList: props.fileList,
        })
    }, [
        props.title,
        props.comment,
        props.fileList,
    ])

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
                <div onClick={() => setState({ ...state, isOpenEditor: true })}>
                    <Text
                        type={'Roboto'}
                        sizeType={'SubTitle'}
                        whiteSpace={'PreWrap'}
                        weightType={'Regular'}
                        color={'Black'}
                    >{
                        state.title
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
                                    title: data.title,
                                    comment: data.text,
                                    isOpenEditor: false,
                                })

                                if (data.title && data.text) {
                                    props.onChange({
                                        id: props.id,
                                        date: new Date(),
                                        title: data.title,
                                        comment: data.text,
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
                            date: new Date(),
                            title: '',
                            comment: '',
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
