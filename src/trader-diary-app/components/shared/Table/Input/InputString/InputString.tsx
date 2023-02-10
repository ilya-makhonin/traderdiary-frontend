import React from 'react'

import { InputProps } from '../../type'

import InputStyles from './InputStringStyles'

const renderDefault = (props: InputProps): React.ReactElement<InputProps> => {
    const classes = InputStyles()
    const ref = React.useRef<HTMLInputElement | null>(null)

    React.useEffect(() => {
        if (ref.current && props.isFocus) {
            ref.current.focus()
        }
    })

    return (
        <label className={classes.default}>
            <input
                ref={ref}
                className={classes.defaultInput}
                type={'text'}
                value={props.value}
                placeholder={props.placeholder}
                maxLength={props.maxLength}
                onChange={
                    (event: React.ChangeEvent<HTMLInputElement>): void => props.onChange(event.target.value)
                }
                onFocus={
                    (event: React.FocusEvent<HTMLInputElement>): void => props.onFocus(event)
                }
                onBlur={
                    (event: React.FocusEvent<HTMLInputElement>): void => props.onBlur(event)
                }
                onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
                    if (event.key === 'Enter' && ref.current) {
                        ref.current.blur()
                    }
                }}
            />
        </label>
    )
}

const renderTitle = (props: InputProps): React.ReactElement<InputProps> => {
    const classes = InputStyles()
    const ref = React.useRef<HTMLInputElement | null>(null)

    React.useEffect(() => {
        if (ref.current && props.isFocus) {
            ref.current.focus()
        }
    })

    return (
        <label className={classes.title}>
            <input
                ref={ref}
                className={classes.titleInput}
                type={'text'}
                value={props.value}
                placeholder={props.placeholder}
                maxLength={props.maxLength}
                onChange={
                    (event: React.ChangeEvent<HTMLInputElement>): void => props.onChange(event.target.value)
                }
                onFocus={
                    (event: React.FocusEvent<HTMLInputElement>): void => props.onFocus(event)
                }
                onBlur={
                    (event: React.FocusEvent<HTMLInputElement>): void => props.onBlur(event)
                }
                onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
                    if (event.key === 'Enter' && ref.current) {
                        ref.current.blur()
                    }
                }}
            />
        </label>
    )
}

export const InputString: React.FunctionComponent<InputProps> = (props: InputProps): React.ReactElement<InputProps> => {
    switch (props.type) {
        case 'Default':
            return renderDefault(props)
        case 'Title':
            return renderTitle(props)
        default:
            return renderDefault(props)
    }
}
