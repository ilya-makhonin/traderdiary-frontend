import React from 'react'

import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

import { defaultValues } from '../../common/DefaultValues'
import Loader from '../shared/Loader/Loader'

export default { title: 'Loader' }

export const LoaderMock: Story<Models.ILoaderProps> = (args: Models.ILoaderProps): React.ReactElement<Element> => {
    return (
        <div
            style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
            }}
        >
            <Loader {...args} />
        </div>
    )
}

LoaderMock.args = {
    type: 'Default',
    colorType: 'White',
    isVisible: false,
}

LoaderMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: defaultValues.LoaderTypeList,
        },
        defaultValue: 'Default',
    },
}
