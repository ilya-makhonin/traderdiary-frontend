import React from 'react'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

import { defaultValues } from '../../common/DefaultValues'
import Icon from '../shared/Icon/Icon'

export default { title: 'Icon' }

interface IState {
    size: Enums.IconSizeType,
}

export const IconMock: Story<Models.IIconProps> = (args: Models.IIconProps): React.ReactElement<Element> => {
    return (
        <div
            style={{
                width: 200,
                height: 200,
                background: 'lightgray',
                boxSizing: 'border-box',
                paddingTop: 10,
            }}
        >
            <Icon {...args} />
        </div>
    )
}

IconMock.args = {
    type: 'BlueLogo',
    size: 'Regular',
    rotate: 0,
}

IconMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: defaultValues.IconTypeList,
        },
        defaultValue: 'BlueLogo',
    },

    size: {
        control: {
            type: 'select',
            options: defaultValues.IconSizeTypeList,
        },
        defaultValue: 'Regular',
    },
}
