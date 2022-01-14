import React from 'react'

import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

import { defaultValues } from '../../common/DefaultValues'
import Text from '../shared/Text/Text'

export default { title: 'Text' }

export const TextMock: Story<Models.ITextProps> = (args: Models.ITextProps): React.ReactElement<Element> => {
    return (
        <div
            style={{
                width: '100%',
            }}
        >
            <Text {...args} />
        </div>
    )
}

TextMock.args = {
    type: 'Roboto',
    sizeType: 'XXLarge',
    weightType: 'Regular',
    color: 'Black',
    whiteSpace: 'Normal',
    title: undefined,
    align: 'Left',
    children: 'Text Mock',
}

TextMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: defaultValues.TextTypeList,
        },
        defaultValue: 'Roboto',
    },

    sizeType: {
        control: {
            type: 'select',
            options: defaultValues.TextSizeTypeList,
        },
        defaultValue: 'XXLarge',
    },

    weightType: {
        control: {
            type: 'select',
            options: defaultValues.TextWeightTypeList,
        },
        defaultValue: 'Regular',
    },

    color: {
        control: {
            type: 'select',
            options: defaultValues.ColorTypeList,
        },
        defaultValue: 'Black',
    },

    whiteSpace: {
        control: {
            type: 'select',
            options: defaultValues.TextWrapTypeList,
        },
        defaultValue: 'Normal',
    },

    align: {
        control: {
            type: 'select',
            options: defaultValues.TextAlignTypeList,
        },
        defaultValue: 'Left',
    },
}
