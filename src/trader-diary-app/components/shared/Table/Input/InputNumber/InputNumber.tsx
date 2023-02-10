import React from 'react'

import { InputNumberProps } from '../../type'

import InputStyles from './InputNumberStyles'

const renderDefault = (props: InputNumberProps): React.ReactElement<InputNumberProps> => {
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
                type={'number'}
                value={props.value}
                placeholder={props.placeholder}
                maxLength={props.maxLength}
                onChange={
                    (event: React.ChangeEvent<HTMLInputElement>): void => props.onChange(
                        event.target.value.replace(/\,/g, '.')
                    )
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

export const InputNumber: React.FunctionComponent<InputNumberProps> = (props: InputNumberProps): React.ReactElement<InputNumberProps> => {
    switch (props.type) {
        case 'Default':
            return renderDefault(props)
        default:
            return renderDefault(props)
    }
}
