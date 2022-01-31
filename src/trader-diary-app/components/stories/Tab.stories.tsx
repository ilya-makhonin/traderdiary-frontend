import React from 'react'

import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

import { defaultValues } from '../../common/DefaultValues'
import Tab from '../shared/Tab/Tab'

export default { title: 'Tab' }

interface IState {
    inputValue: Models.ITabItem<string>,
}

export const TabMock: Story<Models.ITabProps> = (args: Models.ITabProps): React.ReactElement<Element> => {
    const [state, setState] = React.useState<IState>({
        inputValue: {
            value: '',
            title: '',
        },
    })

    return (
        <div
            style={{
                width: '100%',
                boxSizing: 'border-box',
                paddingTop: 10,
                paddingLeft: 20,
            }}
        >
            <Tab<string>
                {...args}
                inputValue={state.inputValue}
                onChange={(value: Models.ITabItem<string>) => setState({ ...state, inputValue: value })}
            />
        </div>
    )
}

TabMock.args = {
    type: 'Default',
    inputValue: {
        value: '',
        title: '',
    },
    dataList: [
        {
            value: 'First',
            title: '0',
        },
        {
            value: 'Second',
            title: '0.0',
        },
        {
            value: 'Third',
            title: '0.00',
        },
    ],
    onChange: (value: Models.ITabItem<string>) => null,
}

TabMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: defaultValues.CheckboxTypeList,
        },
        defaultValue: 'Default',
    },
}
