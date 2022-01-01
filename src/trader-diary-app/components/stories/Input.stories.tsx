import React from 'react'

import Input from '../shared/Input/Input'
import Icon from '../shared/Icon/Icon'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

export default { title: 'Input' }

interface IState {
    value: string,
}

export const InputMock: Story<Models.IInputProps> = (args: Models.IInputProps): React.ReactElement<Element> => {
    const [state, setState] = React.useState<IState>({
        value: '',
    })

    const [isInputError, setError] = React.useState<boolean>(false)

    return (
        <div
            style={{
                width: '100%',
                boxSizing: 'border-box',
                paddingTop: 10,
                paddingLeft: 20,
            }}
        >
            <Input
                {...args}
                value={state.value}
                onChange={
                    (value: string): void => setState(
                        { value: value }
                    )
                }
                isError={isInputError}
                checkError={(isError: boolean) => setError(isError)}
            />
        </div>
    )
}

export const InputPasswordMock: Story<Models.IInputProps> = (args: Models.IInputProps): React.ReactElement<Element> => {
    const [state, setState] = React.useState<IState>({
        value: '',
    })

    const [isInputError, setError] = React.useState<boolean>(false)

    return (
        <div
            style={{
                width: '100%',
                boxSizing: 'border-box',
                paddingTop: 10,
                paddingLeft: 20,
            }}
        >
            <Input
                {...args}
                value={state.value}
                onChange={
                    (value: string): void => setState(
                        { value: value }
                    )
                }
                isError={isInputError}
                checkError={(isError: boolean) => setError(isError)}
            />
        </div>
    )
}

InputMock.args = {
    type: 'Default',
    value: '',
    placeholder: 'placeholder',
    label: 'label',
    onChange: (value: string) => null,
    onFocus: (value: React.FocusEvent<HTMLInputElement>) => null,
    onBlur: (value: React.FocusEvent<HTMLInputElement>) => null,
    isError: false,
    checkError: (isError: boolean) => null,
}

InputMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: ['Default', 'Login', 'Number', 'Phone', 'Email'],
        },
        defaultValue: 'Login',
    },
    value: { control: { disable: true } },
    isError: { control: { disable: true } },
}

InputPasswordMock.args = {
    type: 'Password',
    value: '',
    placeholder: 'placeholder',
    label: 'label',
    onChange: (value: string) => null,
    onFocus: (value: React.FocusEvent<HTMLInputElement>) => null,
    onBlur: (value: React.FocusEvent<HTMLInputElement>) => null,
    isError: false,
    checkError: (isError: boolean) => null,
}

InputPasswordMock.argTypes = {
    type: { control: { disable: true } },
    value: { control: { disable: true } },
    isError: { control: { disable: true } },
}
