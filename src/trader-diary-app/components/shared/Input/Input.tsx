import React, { ChangeEventHandler } from 'react'

import { Text } from 'trader-diary-app'
import { Models } from 'trader-diary-models'

import Icon from '../Icon/Icon'
import InputStyles from './InputStyles'

import { getIsValueForInputLogin } from '../../../common/Util'

interface IPasswordShowValue {
    isShow: boolean,
}

interface IPercentValue {
    value: string,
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
                onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
                    if (event.key === 'Enter' && props.onClickEnter) {
                        props.onClickEnter()
                    }
                }}
            />
            {
                props.isError
                    ? <span className={classes.defaultError}>Error</span>
                    : null
            }
        </label>
    )
}

const renderMainGoal = (props: Models.IInputProps): React.ReactElement<Models.IInputProps> => {
    const classes = InputStyles()

    return (
        <label className={classes.mainGoal}>
            <input
                className={classes.mainGoalInput}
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
                onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
                    if (event.key === 'Enter' && props.onClickEnter) {
                        props.onClickEnter()
                    }
                }}
            />
            {
                props.isError
                    ? <span className={classes.mainGoalError}>Error</span>
                    : null
            }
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
                onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
                    if (event.key === 'Enter' && props.onClickEnter) {
                        props.onClickEnter()
                    }
                }}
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
                    onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
                        if (event.key === 'Enter' && props.onClickEnter) {
                            props.onClickEnter()
                        }
                    }}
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
                onKeyDown={(event: React.KeyboardEvent<HTMLTextAreaElement>) => {
                    if (event.key === 'Enter' && props.onClickEnter) {
                        props.onClickEnter()
                    }
                }}
            />
        </label>
    )
}

const renderPercent = (props: Models.IInputProps): React.ReactElement<Models.IInputProps> => {
    const classes = InputStyles()
    const [state, setState] = React.useState<IPercentValue>({
        value: props.value,
    })

    return (
        <label className={classes.percent}>
            <input
                className={classes.percentInput}
                type={'text'}
                value={state.value}
                placeholder={props.placeholder}
                onChange={
                    (event: React.ChangeEvent<HTMLInputElement>): void => setState(
                        { ...state, value: event.target.value }
                    )
                }
                onFocus={
                    (event: React.FocusEvent<HTMLInputElement>): void => {
                        setState({ ...state, value: state.value.replace(' %', '') })

                        // if (state.value.length) {
                        //     event.target.setSelectionRange(state.value.length, state.value.length)
                        // }

                        if (props.onFocus) {
                            props.onFocus(event)
                        }
                    }
                }
                onBlur={
                    (event: React.FocusEvent<HTMLInputElement>): void => {
                        props.onChange(state.value)

                        if (state.value.length) {
                            setState({ ...state, value: state.value + ' %' })
                        }

                        if (props.onBlur) {
                            props.onBlur(event)
                        }
                    }
                }
                onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
                    if (event.key === 'Enter' && props.onClickEnter) {
                        props.onClickEnter()
                    }
                }}
            />
            {
                props.isError
                    ? <span className={classes.percentError}>Error</span>
                    : null
            }
        </label>
    )
}

const renderTextEditor = (props: Models.IInputProps): React.ReactElement<Models.IInputProps> => {
    const classes = InputStyles()

    return (
        <label className={classes.textEditor}>
            <input
                className={classes.textEditorInput}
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
                onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
                    if (event.key === 'Enter' && props.onClickEnter) {
                        props.onClickEnter()
                    }
                }}
            />
            {
                props.isError
                    ? <span className={classes.textEditorError}>Введите заголовок</span>
                    : null
            }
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
        case 'Percent':
            return renderPercent(props)
        case 'MainGoal':
            return renderMainGoal(props)
        case 'TextEditor':
            return renderTextEditor(props)
        default:
            return renderDefault(props)
    }
}

export default Input
