import React from 'react'

import InputStyles from './InputStyles'

export type InputType = (
    | 'Default'
)

export type InputEvent = (value: React.FocusEvent<HTMLInputElement>) => void

export type InputProps = {
    // TODO added types for diff inputs
    type: InputType,
    value: string,
    placeholder: string,
    onChange: (value: string) => void,
    onFocus: InputEvent,
    onBlur: InputEvent,
}

const renderDefault = (props: InputProps): React.ReactElement<InputProps> => {
    const classes = InputStyles()

    return (
        <label className={classes.default}>
            <input
                className={classes.defaultInput}
                type={'text'}
                value={props.value}
                placeholder={props.placeholder}
                onChange={
                    (event: React.ChangeEvent<HTMLInputElement>): void => props.onChange(event.target.value)
                }
                onFocus={
                    (event: React.FocusEvent<HTMLInputElement>): void => props.onFocus(event)
                }
                onBlur={
                    (event: React.FocusEvent<HTMLInputElement>): void => props.onBlur(event)
                }
            />
        </label>
    )
}

export const Input: React.FunctionComponent<InputProps> = (props: InputProps): React.ReactElement<InputProps> => {
    switch (props.type) {
        case 'Default':
            return renderDefault(props)
        default:
            return renderDefault(props)
    }
}
