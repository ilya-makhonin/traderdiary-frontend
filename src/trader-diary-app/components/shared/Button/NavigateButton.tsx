import React from 'react'
import classNames from 'classnames'

import { Text } from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import ButtonStyles from './ButtonStyles'

const NavigateButton: React.FunctionComponent<Models.INavigateButtonProps> =
(props: Models.INavigateButtonProps): React.ReactElement<Models.INavigateButtonProps> => {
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

export default NavigateButton
