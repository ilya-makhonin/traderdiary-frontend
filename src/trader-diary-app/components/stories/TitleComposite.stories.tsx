import React from 'react'

import TitleComposite from '../composite/TitleComposite/TitleComposite'

import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

import { BrowserRouter } from 'react-router-dom'

export default { title: 'TitleComposite' }

export const TitleCompositeMock: Story<Models.ITitleCompositeProps> = (args: Models.ITitleCompositeProps): React.ReactElement<Element> => {
    return (
        <div
            style={{
                width: '100%',
                boxSizing: 'border-box',
                paddingTop: 10,
                paddingLeft: 20,
            }}
        >
            <BrowserRouter>
                <TitleComposite {...args} />
            </BrowserRouter>
        </div>
    )
}

TitleCompositeMock.args = {
    type: 'Default',
    title: 'Title',
}

TitleCompositeMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: [ 'Default' ],
        },
        defaultValue: 'Default',
    },
}
