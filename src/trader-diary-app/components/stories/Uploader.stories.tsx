import React from 'react'

import Uploader from '../shared/Uploader/Uploader'

import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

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
            options: [ 'Default' ],
        },
        defaultValue: 'Default',
    },
    acceptList: {
        control: {
            type: 'multi-select',
            options: [
                'PDF',
                'Image',
                'Audio',
                'Video',
                'Word',
                'PowerPoint',
                'Excel',
                'Text',
                'All'
            ],
        },
        defaultValue: [],
    },
}
