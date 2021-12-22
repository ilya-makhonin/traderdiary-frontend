import React from 'react'
import classNames from 'classnames'

import { Models } from 'trader-diary-models'

import Icon from '../Icon/Icon'
import CheckboxStyles from './CheckboxStyles'

const Checkbox: React.FunctionComponent<Models.ICheckboxProps> = (props: Models.ICheckboxProps): React.ReactElement<Models.ICheckboxProps> => {
    const classes = CheckboxStyles()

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
