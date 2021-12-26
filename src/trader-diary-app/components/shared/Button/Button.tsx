import React from 'react'
import classNames from 'classnames'

import { Models } from 'trader-diary-models'

import Icon from '../Icon/Icon'
import ButtonStyles from './ButtonStyles'

export type ButtonType = (
    | 'Default'
    | 'NavBar'
    | 'FullWidth'
    | 'FullWidthSlim'
    | 'Icon'
)

export interface IButtonProps {
    type: ButtonType,
    isEnabled: boolean,
    onClick: () => void,
}

const Checkbox: React.FunctionComponent<Models.ICheckboxProps> = (props: Models.ICheckboxProps): React.ReactElement<Models.ICheckboxProps> => {
    const classes = ButtonStyles()

    return (
        <div
            className={classNames(
                classes.baseStyles,
                !props.isEnabled
                    ? classes.baseStylesDisabled
                    : null,
            )}
            onClick={() => {
                if (props.isEnabled) {
                    props.onTap(props.isSelected)
                }
            }}
        >
            <Icon
                type={props.isSelected && props.isEnabled ? 'CheckboxOn' : 'CheckboxOff'}
                size={'Small'}
            />
        </div>
    )
}

export default Checkbox
