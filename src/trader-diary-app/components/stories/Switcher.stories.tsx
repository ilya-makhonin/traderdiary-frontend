import React from 'react'

import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

import { defaultValues } from '../../common/DefaultValues'
import Switcher from '../shared/Switcher/Switcher'

export default { title: 'Switcher' }

interface IState {
    isChecked: boolean,
}

export const SwitcherMock: Story<Models.ISwitcherProps> = (args: Models.ISwitcherProps): React.ReactElement<Element> => {
    const [state, setState] = React.useState<IState>({
        isChecked: false,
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
            <Switcher
                { ...args }
                isChecked={state.isChecked}
                onChange={(value: boolean) => setState({ isChecked: value })}
            />
        </div>
    )
}

SwitcherMock.args = {
    type: 'Default',
    id: 'SwitcherMock',
    isEnabled: true,
    isChecked: true,
    onChange: () => null,
}

SwitcherMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: defaultValues.SwitcherTypeList,
        },
        defaultValue: 'Default',
    },
    isChecked: { control: { disable: true } },
}
