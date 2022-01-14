import React from 'react'

import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

import { BrowserRouter } from 'react-router-dom'

import { defaultValues } from '../../common/DefaultValues'
import HeaderComposite from '../composite/HeaderComposite/HeaderComposite'
import { linkContact } from '../../modules/Routes'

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
        },
        {
            title: 'Notice',
            path: 'n',
        },
        {
            title: 'Library',
            path: '/l',
        },
        {
            title: 'Goal',
            path: '/g',
        },
        {
            title: 'Statistic',
            path: '/s',
        },
        {
            title: 'Watch list',
            path: '/w',
        },
    ],
    connectLink: linkContact,
    performLogout: () => null,
}

HeaderCompositeMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: defaultValues.HeaderCompositeTypeList,
        },
        defaultValue: 'Default',
    },
}
