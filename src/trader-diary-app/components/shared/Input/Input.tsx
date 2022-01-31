import React, { ChangeEventHandler } from 'react'

import { Text } from 'trader-diary-app'
import { Models } from 'trader-diary-models'

import Icon from '../Icon/Icon'
import InputStyles from './InputStyles'

import { getIsValueForInputLogin } from '../../../common/Util'

interface IPasswordShowValue {
    isShow: boolean,
}

const renderDefault = (props: Models.IInputProps): React.ReactElement<Models.IInputProps> => {
    const classes = InputStyles()

    return (
        <label className={classes.default}>
            <Text
                type={'Roboto'}
                sizeType={'Description'}
                weightType={'Regular'}
                color={'Nevada'}
                whiteSpace={'Normal'}
            >
                { props.label }
            </Text>
            <input
                className={classes.defaultInput}
                type={'text'}
                value={props.value}
                placeholder={props.placeholder}
                onChange={
                    (event: React.ChangeEvent<HTMLInputElement>): void => props.onChange(event.target.value)
                }
                onFocus={
                    (event: React.FocusEvent<HTMLInputElement>): void => props.onFocus && props.onFocus(event)
                }
                onBlur={
                    (event: React.FocusEvent<HTMLInputElement>): void => props.onBlur && props.onBlur(event)
                }
            />
            { /*<span className={classes.defaultError}>Error</span>*/ }
        </label>
    )
}

const renderLogin = (props: Models.IInputProps): React.ReactElement<Models.IInputProps> => {
    const classes = InputStyles()

    return (
        <label className={classes.login}>
            <Text
                type={'Roboto'}
                sizeType={'Description'}
                weightType={'Regular'}
                color={'Nevada'}
                whiteSpace={'Normal'}
            >
                { props.label }
            </Text>
            <input
                className={classes.loginInput}
                type={'text'}
                value={props.value}
                placeholder={props.placeholder}
                onChange={
                    (event: React.ChangeEvent<HTMLInputElement>): void => {
                        props.onChange(event.target.value)

                        if (getIsValueForInputLogin(event.target.value)) {
                            props.checkError(true)
                        } else {
                            props.checkError(false)
                        }
                    }
                }
                onFocus={
                    (event: React.FocusEvent<HTMLInputElement>): void => props.onFocus && props.onFocus(event)
                }
                onBlur={
                    (event: React.FocusEvent<HTMLInputElement>): void => {
                        if (props.onBlur) {
                            props.onBlur(event)
                        }

                        if (!props.value && props.isError) {
                            props.checkError(false)
                        }
                    }
                }
            />
            {
                props.isError
                    ? <span className={classes.loginError}>Error</span>
                    : null
            }
        </label>
    )
}

const renderPassword = (props: Models.IInputProps): React.ReactElement<Models.IInputProps> => {
    const classes = InputStyles()
    const [state, setState] = React.useState<IPasswordShowValue>({
        isShow: false,
    })

    return (
        <label className={classes.password}>
            <Text
                type={'Roboto'}
                sizeType={'Description'}
                weightType={'Regular'}
                color={'Nevada'}
                whiteSpace={'Normal'}
            >
                { props.label }
            </Text>
            <div className={classes.passwordInputContainer}>
                <input
                    className={classes.passwordInput}
                    type={state.isShow ? 'text' : 'password'}
                    value={props.value}
                    placeholder={props.placeholder}
                    onChange={
                        (event: React.ChangeEvent<HTMLInputElement>): void => props.onChange(event.target.value)
                    }
                    onFocus={
                        (event: React.FocusEvent<HTMLInputElement>): void => props.onFocus && props.onFocus(event)
                    }
                    onBlur={
                        (event: React.FocusEvent<HTMLInputElement>): void => props.onBlur && props.onBlur(event)
                    }
                />
                <span
                    className={classes.passwordShowButton}
                    onMouseDown={() => setState({ isShow: true })}
                    onMouseUp={() => setState({ isShow: false })}
                >
                    Показать
                </span>
            </div>
            {
                props.isError
                    ? <span className={classes.passwordError}>Error</span>
                    : null
            }
        </label>
    )
}

const renderTextArea = (props: Models.IInputProps): React.ReactElement<Models.IInputProps> => {
    const classes = InputStyles()

    return (
        <label className={classes.textarea}>
            <textarea
                className={classes.textareaInput}
                value={props.value}
                onChange={
                    (event: React.ChangeEvent<HTMLTextAreaElement>) => props.onChange(event.target.value)
                }
                onFocus={(event: React.FocusEvent<HTMLTextAreaElement>) => null}
                onBlur={(event: React.FocusEvent<HTMLTextAreaElement>) => null}
            />
        </label>
    )
}

const Input: React.FunctionComponent<Models.IInputProps> = (props: Models.IInputProps): React.ReactElement<Models.IInputProps> => {
    switch (props.type) {
        case 'Default':
            return renderDefault(props)
        case 'Login':
            return renderLogin(props)
        case 'Password':
            return renderPassword(props)
        case 'Number':
            return renderDefault(props)
        case 'Phone':
            return renderDefault(props)
        case 'Email':
            return renderDefault(props)
        case 'TextArea':
            return renderTextArea(props)
        default:
            return renderDefault(props)
    }
}

export default Input
