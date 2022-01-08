import React from 'react'

import { Text } from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import ButtonStyles from './ButtonStyles'

const renderDefault = (props: Models.INavigateButtonProps): React.ReactElement => {
    const classes = ButtonStyles()

    return (
        <button className={classes.default}>
            <Text
                type={'Roboto'}
                sizeType={props.isSelected ? 'H2' : 'SubTitle'}
                weightType={props.isSelected ? 'Bold' : 'Regular'}
                color={'Denim'}
                whiteSpace={'Normal'}
                align={'Center'}
            >
                { props.children }
            </Text>
        </button>
    )
}

const renderSmall = (props: Models.INavigateButtonProps): React.ReactElement => {
    const classes = ButtonStyles()

    return (
        <button className={classes.default}>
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

const renderBig = (props: Models.INavigateButtonProps): React.ReactElement => {
    const classes = ButtonStyles()

    return (
        <button className={classes.default}>
            <Text
                type={'Roboto'}
                sizeType={'H2'}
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

const NavigateButton: React.FunctionComponent<Models.INavigateButtonProps> =
(props: Models.INavigateButtonProps): React.ReactElement<Models.INavigateButtonProps> => {
    switch (props.type) {
        case 'Default':
            return renderDefault(props)
        case 'Big':
            return renderBig(props)
        case 'Small':
            return renderSmall(props)
        default:
            return renderDefault(props)
    }
}

export default NavigateButton
