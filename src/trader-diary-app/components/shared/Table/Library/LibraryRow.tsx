import React from 'react'

import {
    Button,
    Checkbox,
    Icon,
} from 'trader-diary-app'

import { InputString } from '../Input/InputString/InputString'

import {
    LibraryRowProps,
    EmptyLibraryRowProps,
} from '../type'

import { LibraryRowStyles } from './LibraryStyles'

interface IState {
    author: string,
    book: string,
    isRead: boolean,
}

export const EmptyLibraryRow: React.FunctionComponent<EmptyLibraryRowProps> = (props: EmptyLibraryRowProps) => {
    const classes = LibraryRowStyles({ isColor: true })
    const [state, setState] = React.useState<IState>({
        author: '',
        book: '',
        isRead: false,
    })

    return (
        <div className={classes.rowContainer}>
            <div className={classes.rowLeftPart}>
                <div className={classes.bookCell}>
                    <InputString
                        type={'Default'}
                        value={state.book}
                        placeholder={'Название книги'}
                        onChange={(value: string) => setState({ ...state, book: value })}
                        onFocus={() => null}
                        onBlur={() => {
                            if (state.author && state.book) {
                                props.onChange({
                                    id: '',
                                    author: state.author,
                                    book: state.book,
                                    isRead: false,
                                    isNewRow: true,
                                    isDeleteRow: false,
                                })

                                setState({
                                    author: '',
                                    book: '',
                                    isRead: false,
                                })
                            }
                        }}
                    />
                </div>
                <div className={classes.authorCell}>
                    <InputString
                        type={'Default'}
                        value={state.author}
                        placeholder={'Автор'}
                        onChange={(value: string) => setState({ ...state, author: value })}
                        onFocus={() => null}
                        onBlur={() => {
                            if (state.author && state.book) {
                                props.onChange({
                                    id: '',
                                    author: state.author,
                                    book: state.book,
                                    isRead: false,
                                    isNewRow: true,
                                    isDeleteRow: false,
                                })

                                setState({
                                    author: '',
                                    book: '',
                                    isRead: false,
                                })
                            }
                        }}
                    />
                </div>
            </div>
            <div className={classes.readCell}>
                <Checkbox
                    type={'Default'}
                    isEnabled={true}
                    isSelected={state.isRead}
                    onTap={() => setState({ ...state, isRead: false })}
                />
            </div>
            <div className={classes.closeCell} />
        </div>
    )
}

export const LibraryRow: React.FunctionComponent<LibraryRowProps> = (props: LibraryRowProps) => {
    const classes = LibraryRowStyles({ isColor: props.isColor })
    const [state, setState] = React.useState<IState>({
        author: props.author,
        book: props.title,
        isRead: props.isRead,
    })

    return (
        <div className={classes.rowContainer}>
            <div className={classes.rowLeftPart}>
                <div className={classes.bookCell}>
                    <InputString
                        type={'Default'}
                        value={state.book}
                        placeholder={'Название книги'}
                        onChange={(value: string) => setState({ ...state, book: value })}
                        onFocus={() => null}
                        onBlur={() => props.onChange({
                            id: props.id,
                            author: state.author,
                            book: state.book,
                            isRead: state.isRead,
                            isNewRow: false,
                            isDeleteRow: false,
                        })}
                    />
                </div>
                <div className={classes.authorCell}>
                    <InputString
                        type={'Default'}
                        value={state.author}
                        placeholder={'Автор'}
                        onChange={(value: string) => setState({ ...state, author: value })}
                        onFocus={() => null}
                        onBlur={() => props.onChange({
                            id: props.id,
                            author: state.author,
                            book: state.book,
                            isRead: state.isRead,
                            isNewRow: false,
                            isDeleteRow: false,
                        })}
                    />
                </div>
            </div>
            <div className={classes.readCell}>
                <Checkbox
                    type={'Default'}
                    isEnabled={true}
                    isSelected={state.isRead}
                    onTap={(isSelected: boolean) => {
                        setState({ ...state, isRead: !state.isRead })

                        props.onChange({
                            id: props.id,
                            author: state.author,
                            book: state.book,
                            isRead: !isSelected,
                            isNewRow: false,
                            isDeleteRow: false,
                        })
                    }}
                />
            </div>
            <div className={classes.closeCell}>
                <Button
                    type={'Icon'}
                    isEnabled={true}
                    isLoading={false}
                    onClick={() => {
                        props.onChange({
                            id: props.id,
                            author: '',
                            book: '',
                            isRead: false,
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
