import React from 'react'
import moment from 'moment'

import {
    Modal,
    Text,
    TextEditor,
} from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import {
    NoteRowProps,
    EmptyNoteRowProps,
} from '../type'

import { NoteRowStyles } from './NoteStyles'

interface IState {
    isOpenEditor: boolean,
}

interface IEmptyRowState extends IState {
    text: string,
    placeholder: string,
}

export const EmptyNoteRow: React.FunctionComponent<EmptyNoteRowProps> = (props: EmptyNoteRowProps) => {
    const classes = NoteRowStyles({ isColor: props.isColor })
    const [state, setState] = React.useState<IEmptyRowState>({
        isOpenEditor: false,
        text: '',
        placeholder: 'Ваша заметка',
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
                    >{
                        state.placeholder
                    }</Text>
                </div>
                <Modal
                    type={'Dark'}
                    isVisible={state.isOpenEditor}
                    onClickLayout={() => setState({ ...state, isOpenEditor: false })}
                >
                    <div style={{ width: '50%', height: '50%' }}>
                        <TextEditor
                            type={'Default'}
                            html={'<p>kjhkjhlkjh <span class="#B80000" style="color:#B80000">jkjlkjl</span>;<span class="#004DCF" style="color:#004DCF">kj</span> <span class="#B80000" style="color:#B80000">jhsjhvsdkv</span> <span class="#008B02" style="color:#008B02">jhgsdjvsdlivh</span> <span class="#DB3E00" style="color:#DB3E00">hvkjsdhvskdjh <span class="#000000" style="color:#000000">vdbafbbasbfs</span></span></p>'}
                            onClickSave={(value: Models.ITextEditorExportData) => {
                                setState({ ...state, isOpenEditor: false })

                                props.onChange({
                                    id: '',
                                    date: new Date(),
                                    text: state.text,
                                    fileList: [],
                                    isNewRow: true,
                                })
                            }}
                            onClickClose={() => setState({ ...state, isOpenEditor: false })}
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
                <div onClick={() => setState({ isOpenEditor: true })}>
                    <Text
                        type={'Roboto'}
                        sizeType={'SubTitle'}
                        whiteSpace={'PreWrap'}
                        weightType={'Regular'}
                        color={'Black'}
                    >{
                        props.noteText
                    }</Text>
                </div>
                <Modal
                    type={'Dark'}
                    isVisible={state.isOpenEditor}
                    onClickLayout={() => setState({ isOpenEditor: false })}
                >
                    <div style={{ width: '50%', height: '50%' }}>
                        <TextEditor
                            type={'Default'}
                            title={props.noteText}
                            html={props.noteText}
                            onClickSave={(value: Models.ITextEditorExportData) => {
                                setState({ ...state, isOpenEditor: false })

                                props.onChange({
                                    id: props.id,
                                    date: new Date(),
                                    text: props.noteText,
                                    fileList: [],
                                    isNewRow: false,
                                })
                            }}
                            onClickClose={() => setState({ ...state, isOpenEditor: false })}
                        />
                    </div>
                </Modal>
            </div>
        </div>
    )
}
