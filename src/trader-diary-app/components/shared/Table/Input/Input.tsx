import React from 'react'

import { InputProps } from '../type'

import InputStyles from './InputStyles'

const renderDefault = (props: InputProps): React.ReactElement<InputProps> => {
    const classes = InputStyles()
    const ref = React.useRef<HTMLInputElement | null>(null)

    React.useEffect(() => {
        const current = ref.current

        if (current) {
            current.addEventListener('keyup', (event: KeyboardEvent) => {
                if (event.keyCode === 13) {
                    current.blur()
                }
            })
        }
    }, [props.type])

    return (
        <label className={classes.default}>
            <input
                ref={ref}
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
