import React from 'react'

import { Checkbox } from 'trader-diary-app'

import { Input } from '../Input/Input'

import { LibraryRowProps } from '../type'

import { LibraryRowStyles } from './LibraryStyles'

interface IState {
    author: string,
    book: string,
    isRead: boolean,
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
                    <Input
                        type={'Default'}
                        value={state.book}
                        placeholder={''}
                        onChange={(value: string) => setState({ ...state, book: value })}
                        onFocus={() => null}
                        onBlur={() => null}
                    />
                </div>
                <div className={classes.authorCell}>
                    <Input
                        type={'Default'}
                        value={state.author}
                        placeholder={''}
                        onChange={(value: string) => setState({ ...state, author: value })}
                        onFocus={() => null}
                        onBlur={() => null}
                    />
                </div>
            </div>
            <div className={classes.readCell}>
                <Checkbox
                    type={'Default'}
                    isEnabled={true}
                    isSelected={state.isRead}
                    onTap={() => setState({ ...state, isRead: !state.isRead })}
                />
            </div>
        </div>
    )
}
