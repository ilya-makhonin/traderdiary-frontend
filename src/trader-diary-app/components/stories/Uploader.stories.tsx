import React from 'react'

import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

import { defaultValues } from '../../common/DefaultValues'
import Uploader from '../shared/Uploader/Uploader'

export default { title: 'Uploader' }

export const UploaderMock: Story<Models.IUploaderProps> = (args: Models.IUploaderProps): React.ReactElement<Element> => {
    return (
        <div
            style={{
                width: '100%',
                boxSizing: 'border-box',
                paddingTop: 10,
                paddingLeft: 20,
            }}
        >
            <Uploader {...args} />
        </div>
    )
}

UploaderMock.args = {
    type: 'Default',
    onSubmit: (formData: FormData) => null,
    acceptList: [],
}

UploaderMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: defaultValues.UploaderTypeList,
        },
        defaultValue: 'Default',
    },
    acceptList: {
        control: {
            type: 'multi-select',
            options: defaultValues.UploaderAcceptFileTypeList,
        },
        defaultValue: [],
    },
}
