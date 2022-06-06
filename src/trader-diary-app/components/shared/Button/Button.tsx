import React from 'react'

import {
    Icon,
    Text,

    ColorsPlatform,
} from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import ButtonStyles from './ButtonStyles'

const renderDefault = (props: Models.IButtonProps): React.ReactElement<Models.IButtonProps> => {
    const classes = ButtonStyles()

    return (
        <button
            className={classes.default}
            onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                if (props.isEnabled || !props.isLoading) {
                    props.onClick(event)
                }
            }}
        >
            <Text
                type={'Roboto'}
                sizeType={'SubTitle'}
                weightType={'Regular'}
                color={'Denim'}
                whiteSpace={'Normal'}
                align={'Center'}
            >
                { props.children }
            </Text>
        </button>
    )
}

const renderFullWidth = (props: Models.IButtonProps): React.ReactElement<Models.IButtonProps> => {
    const classes = ButtonStyles()

    return (
        <button
            className={classes.fullWidth}
            onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                if (props.isEnabled || !props.isLoading) {
                    props.onClick(event)
                }
            }}
        >
            <Text
                type={'Roboto'}
                sizeType={'Description'}
                weightType={'Regular'}
                color={'White'}
                whiteSpace={'Normal'}
                align={'Center'}
            >
                { props.children }
            </Text>
        </button>
    )
}

const renderContentWidth = (props: Models.IButtonProps): React.ReactElement<Models.IButtonProps> => {
    const classes = ButtonStyles()

    return (
        <button
            className={classes.contentWidth}
            style={{
                backgroundColor: ColorsPlatform.getColorsByType(props.color || 'White'),
            }}
            onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                if (props.isEnabled || !props.isLoading) {
                    props.onClick(event)
                }
            }}
        >
            <Text
                type={'Roboto'}
                sizeType={'SubTitle'}
                weightType={'Regular'}
                color={'White'}
                whiteSpace={'Normal'}
                align={'Center'}
            >
                { props.children }
            </Text>
        </button>
    )
}

const renderSmall = (props: Models.IButtonProps): React.ReactElement<Models.IButtonProps> => {
    const classes = ButtonStyles()

    return (
        <button
            className={classes.small}
            style={{
                backgroundColor: props.type === 'SmallLink'
                    ? ColorsPlatform.getColorsByType('Link')
                    : props.type === 'SmallLight'
                        ? 'rgba(0, 66, 105, 0.07)'
                        : ColorsPlatform.getColorsByType('White'),
            }}
            onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                if (props.isEnabled || !props.isLoading) {
                    props.onClick(event)
                }
            }}
        >
            <Text
                type={'Roboto'}
                sizeType={'Description'}
                weightType={'Regular'}
                color={
                    props.type === 'SmallLink'
                        ? 'White'
                        : props.type === 'SmallLight'
                            ? 'RegentGray'
                            : 'Black'
                }
                whiteSpace={'Normal'}
                align={'Center'}
            >
                { props.children }
            </Text>
        </button>
    )
}

const renderFullWidthSlim = (props: Models.IButtonProps): React.ReactElement<Models.IButtonProps> => {
    const classes = ButtonStyles()

    return (
        <button
            className={classes.fullWidthSlim}
            onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                if (props.isEnabled || !props.isLoading) {
                    props.onClick(event)
                }
            }}
        >
            <Text
                type={'Roboto'}
                sizeType={'Calibri'}
                weightType={'Regular'}
                color={'White'}
                whiteSpace={'Normal'}
                align={'Center'}
            >
                { props.children }
            </Text>
        </button>
    )
}

const renderIcon = (props: Models.IButtonProps): React.ReactElement<Models.IButtonProps> => {
    const classes = ButtonStyles()

    return (
        <button
            className={classes.icon}
            onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                if (props.isEnabled || !props.isLoading) {
                    props.onClick(event)
                }
            }}
        >
            { props.children }
        </button>
    )
}

const renderRoundIcon = (props: Models.IButtonProps): React.ReactElement<Models.IButtonProps> => {
    const classes = ButtonStyles()

    return (
        <button
            className={classes.roundIcon}
            onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                if (props.isEnabled || !props.isLoading) {
                    props.onClick(event)
                }
            }}
        >
            { props.children }
        </button>
    )
}

const renderLogout = (props: Models.IButtonProps): React.ReactElement<Models.IButtonProps> => {
    const classes = ButtonStyles()

    return (
        <button
            className={classes.logout}
            onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                if (props.isEnabled || !props.isLoading) {
                    props.onClick(event)
                }
            }}
        >
            <div className={classes.iconLogout}>
                <Icon
                    type={'BlueLogout'}
                    size={'Logout'}
                />
            </div>
            <Text
                type={'Roboto'}
                sizeType={'SubTitle'}
                weightType={'Regular'}
                color={'Denim'}
                whiteSpace={'Normal'}
                align={'Center'}
            >
                { props.children }
            </Text>
        </button>
    )
}

const renderUpperTitleWithCountur = (props: Models.IButtonProps): React.ReactElement<Models.IButtonProps> => {
    const classes = ButtonStyles()

    return (
        <button
            className={classes.success}
            onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                if (props.isEnabled || !props.isLoading) {
                    props.onClick(event)
                }
            }}
        >
            <Text
                type={'Roboto'}
                sizeType={'Caption'}
                weightType={'Regular'}
                color={'Success'}
                whiteSpace={'Normal'}
                align={'Center'}
            >
                { props.children.toString().toUpperCase() }
            </Text>
        </button>
    )
}

const Button: React.FunctionComponent<Models.IButtonProps> = (props: Models.IButtonProps): React.ReactElement<Models.IButtonProps> => {
    switch (props.type) {
        case 'Default': {
            if (typeof props.children !== 'string') {
                return <div />
            }
            return renderDefault(props)
        }
        case 'FullWidth': {
            if (typeof props.children !== 'string') {
                return <div />
            }
            return renderFullWidth(props)
        }
        case 'FullWidthSlim': {
            if (typeof props.children !== 'string') {
                return <div />
            }
            return renderFullWidthSlim(props)
        }
        case 'Icon': {
            if (
                typeof props.children !== 'string' &&
                typeof props.children.type === 'function' &&
                props.children.type.name !== 'Icon'
            ) {
                return <div />
            }
            return renderIcon(props)
        }
        case 'RoundIcon': {
            if (
                typeof props.children !== 'string' &&
                typeof props.children.type === 'function' &&
                props.children.type.name !== 'Icon'
            ) {
                return <div />
            }
            return renderRoundIcon(props)
        }
        case 'Logout': {
            if (typeof props.children !== 'string') {
                return <div />
            }
            return renderLogout(props)
        }
        case 'UpperTitleWithCountur': {
            if (typeof props.children !== 'string') {
                return <div />
            }
            return renderUpperTitleWithCountur(props)
        }
        case 'ContentWidth': {
            if (typeof props.children !== 'string') {
                return <div />
            }
            return renderContentWidth(props)
        }
        case 'Small':
        case 'SmallLink':
        case 'SmallLight': {
            if (typeof props.children !== 'string') {
                return <div />
            }
            return renderSmall(props)
        }
        default:
            if (typeof props.children !== 'string') {
                return <div />
            }
            return renderDefault(props)
    }
}

export default Button
