import React from 'react'
import classNames from 'classnames'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import IconStyles from './IconStyles'

const IconImages = {
    Checkbox: {
        CheckboxOn: {
            white: require('./Images/Checkbox/white_checkbox_on.png'),
        },
        CheckboxOff: {
            white: require('./Images/Checkbox/white_checkbox_off.png'),
        },
    },
}

const getIconByType = (type: Enums.IconType): string => {
    switch (type) {
        case 'CheckboxOn':
            return IconImages.Checkbox.CheckboxOn.white
        case 'CheckboxOff':
            return IconImages.Checkbox.CheckboxOff.white
        default:
            throw new Error('Error icon type!')
    }
}

const getIconSize = (size: Enums.IconSizeType, classes: any): string => {
    switch (size) {
        case 'ExtraSmall':
            return classes.extraSmall
        case 'Small':
            return classes.small
        case 'Large':
            return classes.large
        case 'ExtraLarge':
            return classes.extraLarge
        case 'Loader':
            return classes.loader
        case 'Regular':
            return classes.regular
        case 'FullScreen':
            return classes.fullScreen
        default:
            throw new Error('Error icon size type!')
    }
}

const Icon: React.FunctionComponent<Models.IIconProps> = (props: Models.IIconProps): React.ReactElement<Element> => {
    const classes = IconStyles(props.rotate ? props.rotate : 0)

    const icon: string = getIconByType(props.type)
    const size: string = getIconSize(props.size, classes)

    return (
        <img
            src={icon}
            className={classNames(classes.baseIconStyles, classes.rotate, size)}
        />
    )
}

export default Icon
