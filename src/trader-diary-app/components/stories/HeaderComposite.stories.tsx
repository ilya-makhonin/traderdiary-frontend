import React from 'react'

import HeaderComposite from '../composite/HeaderComposite/HeaderComposite'

import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

import { BrowserRouter } from 'react-router-dom'

export default { title: 'HeaderComposite' }

export const HeaderCompositeMock: Story<Models.IHeaderCompositeProps> = (args: Models.IHeaderCompositeProps): React.ReactElement<Element> => {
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
                <HeaderComposite {...args} />
            </BrowserRouter>
        </div>
    )
}

HeaderCompositeMock.args = {
    type: 'Default',
    sectionList: [
        {
            title: 'Main',
            path: '/',
            isSelected: true,
        },
        {
            title: 'Notice',
            path: '/',
            isSelected: false,
        },
        {
            title: 'Library',
            path: '/',
            isSelected: false,
        },
        {
            title: 'Goal',
            path: '/',
            isSelected: false,
        },
        {
            title: 'Statistic',
            path: '/',
            isSelected: false,
        },
        {
            title: 'Watch list',
            path: '/',
            isSelected: false,
        },
    ],
    connectPath: '',
    performLogout: () => null,
}

HeaderCompositeMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: [ 'Default' ],
        },
        defaultValue: 'Default',
    },
}
