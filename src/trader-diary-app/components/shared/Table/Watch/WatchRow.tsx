import React from 'react'
import moment from 'moment'

import {
    Button,
    Icon,
    PopoverPosition,
    Text,
    Uploader,
} from 'trader-diary-app'

import { InputString } from '../Input/InputString/InputString'
import { TextArea } from '../Input/TextArea/TextArea'
import { FileList } from '../Input/FileList/FileList'

import {
    WatchRowProps,
    EmptyWatchRowProps,
    FileItem,
} from '../type'

import { WatchRowStyles } from './WatchStyles'

interface IState {
    tiker: string,
    commentTitle: string,
    comment: string,
    fileList: FileItem[] | null,
    isUploader: boolean,
}

interface INewRowState {
    tiker: string,
    commentTitle: string,
    comment: string,
    fileList: File[] | null,
    isUploader: boolean,
}

export const EmptyWatchRow: React.FunctionComponent<EmptyWatchRowProps> = (props: EmptyWatchRowProps) => {
    const classes = WatchRowStyles({ isColor: true })
    const [state, setState] = React.useState<INewRowState>({
        tiker: '',
        commentTitle: '',
        comment: '',
        fileList: null,
        isUploader: true,
    })

    return (
        <div className={classes.rowContainer}>
            <div className={classes.cellDate}>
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
            <div className={classes.cellTiker}>
                    <InputString
                        type={'Default'}
                        value={state.tiker}
                        placeholder={'Тикер'}
                        maxLength={10}
                        onChange={(value: string) => {
                            setState({ ...state, tiker: value })
                        }}
                        onFocus={() => null}
                        onBlur={() => {
                            if (state.tiker && state.comment) {
                                props.onChange({
                                    tiker: state.tiker,
                                    commentTitle: state.commentTitle,
                                    comment: state.comment,
                                    fileList: state.fileList ? state.fileList : [],
                                })

                                setState({
                                    tiker: '',
                                    commentTitle: '',
                                    comment: '',
                                    fileList: null,
                                    isUploader: true,
                                })
                            }
                        }}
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
                            { state.comment || 'Комментарий' }
                        </Text>
                    )}
                    getPopover={(onClose: () => void) => (
                        <div style={{ width: 600, height: 250, }}>
                            <TextArea
                                type={'Default'}
                                value={state.comment}
                                placeholder={'placeholder'}
                                onSave={(value: string) => {
                                    setState({ ...state, comment: value })
                                    onClose()

                                    if (state.tiker && value) {
                                        props.onChange({
                                            tiker: state.tiker,
                                            commentTitle: state.commentTitle,
                                            comment: value,
                                            fileList: state.fileList ? state.fileList : [],
                                        })

                                        setState({
                                            tiker: '',
                                            commentTitle: '',
                                            comment: '',
                                            fileList: null,
                                            isUploader: true,
                                        })
                                    }
                                }}
                                onFocus={() => null}
                                onBlur={() => null}
                            />
                        </div>
                    )}
                    isExtractTargetValue={true}
                    onClickLayout={(value: string) => {
                        setState({ ...state, comment: value })

                        if (state.tiker && value) {
                            props.onChange({
                                tiker: state.tiker,
                                commentTitle: state.commentTitle,
                                comment: value,
                                fileList: state.fileList ? state.fileList : [],
                            })

                            setState({
                                tiker: '',
                                commentTitle: '',
                                comment: '',
                                fileList: null,
                                isUploader: true,
                            })
                        }
                    }}
                />
            </div>
            <div className={classes.cellFile}>
            {
                    state.isUploader || !state.fileList || state.fileList.length === 0
                        ? <Uploader
                            type={'Table'}
                            onSubmit={(fileList: File[]) => {
                                setState({
                                    ...state,
                                    fileList: fileList,
                                    isUploader: false,
                                })
                            }}
                            acceptList={[
                                'Image',
                                'PDF',
                                'PowerPoint',
                                'Text',
                                'Excel',
                                'Word',
                            ]}
                            maxFileCount={state.fileList ? 4 - state.fileList.length : 4 }
                            onClose={
                                state.fileList && state.fileList.length > 0
                                    ? () => setState({ ...state, isUploader: false })
                                    : undefined
                            }
                        />
                        : <FileList
                            type={'Default'}
                            fileList={
                                state.fileList
                                    ? state.fileList.map((value: File, index: number) => ({
                                        id: index.toString(),
                                        name: value.name,
                                    }))
                                    : null
                            }
                            onDelite={(fileId: string) => {
                                if (state.fileList) {
                                    setState({
                                        ...state,
                                        fileList: state.fileList.filter((_, index: number) => {
                                            return parseInt(fileId, 10) !== index
                                        })
                                    })
                                }
                            }}
                            onLoad={() => setState({
                                ...state,
                                isUploader: state.fileList
                                    ? state.fileList.length < 4
                                    : true,
                            })}
                        />
                }
            </div>
            <div className={classes.closeCell} />
        </div>
    )
}

export const WatchRow: React.FunctionComponent<WatchRowProps> = (props: WatchRowProps) => {
    const classes = WatchRowStyles({ isColor: props.isColor })
    const [state, setState] = React.useState<IState>({
        tiker: props.tiker,
        commentTitle: props.commentTitle,
        comment: props.comment,
        fileList: props.fileList,
        isUploader: (props.fileList && props.fileList.length > 0)
            ? false
            : true,
    })

    React.useEffect(() => {
        setState({
            ...state,
            tiker: props.tiker,
            commentTitle: props.commentTitle,
            comment: props.comment,
            fileList: props.fileList,
        })
    }, [
        props.tiker,
        props.commentTitle,
        props.comment,
        props.fileList,
    ])

    return (
        <div className={classes.rowContainer}>
            <div className={classes.cellDate}>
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
            <div className={classes.cellTiker}>
                    <InputString
                        type={'Default'}
                        value={state.tiker}
                        placeholder={''}
                        maxLength={10}
                        onChange={(value: string) => {
                            setState({ ...state, tiker: value })
                        }}
                        onFocus={() => null}
                        onBlur={() => {
                            if (state.tiker && state.comment) {
                                props.onChange({
                                    id: props.id,
                                    tiker: state.tiker,
                                    commentTitle: state.commentTitle,
                                    comment: state.comment,
                                    fileList: state.fileList ? state.fileList.filter((value: FileItem) => {
                                        return value.id.length > 0
                                    }) : [],
                                    isNewRow: false,
                                    isDeleteRow: false
                                })
                            }
                        }}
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
                            { state.comment || 'Ваша цель' }
                        </Text>
                    )}
                    getPopover={(onClose: () => void) => (
                        <div style={{ width: 600, height: 250, }}>
                            <TextArea
                                type={'Default'}
                                value={state.comment}
                                placeholder={'placeholder'}
                                onSave={(value: string) => {
                                    setState({ ...state, comment: value })
                                    onClose()

                                    if (state.tiker && state.comment) {
                                        props.onChange({
                                            id: props.id,
                                            tiker: state.tiker,
                                            commentTitle: state.commentTitle,
                                            comment: value,
                                            fileList: state.fileList ? state.fileList.filter((item: FileItem) => {
                                                return item.id.length > 0
                                            }) : [],
                                            isNewRow: false,
                                            isDeleteRow: false
                                        })
                                    }
                                }}
                                onFocus={() => null}
                                onBlur={() => null}
                            />
                        </div>
                    )}
                    isExtractTargetValue={true}
                    onClickLayout={(value: string) => {
                        setState({ ...state, comment: value })

                        if (state.tiker && state.comment) {
                            props.onChange({
                                id: props.id,
                                tiker: state.tiker,
                                commentTitle: state.commentTitle,
                                comment: value,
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
            <div className={classes.cellFile}>
                {
                    state.isUploader || !state.fileList || state.fileList.length === 0
                        ? <Uploader
                            type={'Table'}
                            onSubmit={(fileList: File[]) => {
                                setState({ ...state, isUploader: false })
                                props.onFileLoad(props.id, fileList)
                            }}
                            acceptList={[
                                'Image',
                                'PDF',
                                'PowerPoint',
                                'Text',
                                'Excel',
                                'Word',
                            ]}
                            maxFileCount={state.fileList ? 4 - state.fileList.length : 4 }
                            onClose={
                                state.fileList && state.fileList.length > 0
                                    ? () => setState({ ...state, isUploader: false })
                                    : undefined
                            }
                        />
                        : <FileList
                            type={'Default'}
                            fileList={state.fileList}
                            onGetFile={props.onGetFile}
                            onDelite={(fileId: string) => props.onFileDelete(props.id, fileId)}
                            onLoad={() => setState({
                                ...state,
                                isUploader: state.fileList
                                    ? state.fileList.length < 4
                                    : true,
                            })}
                        />
                }
            </div>
            <div className={classes.closeCell}>
                <Button
                    type={'Icon'}
                    isEnabled={true}
                    isLoading={false}
                    onClick={() => {
                        props.onChange({
                            id: props.id,
                            tiker: '',
                            commentTitle: '',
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
