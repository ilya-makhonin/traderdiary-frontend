import React from 'react'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

import { defaultValues } from '../../common/DefaultValues'
import Input from '../shared/Input/Input'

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

export const InputWithHookMock: Story<Models.IInputProps> = (args: Models.IInputProps): React.ReactElement<Element> => {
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
                key={JSON.stringify(args)}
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
            options: defaultValues.InputTypeList.filter(
                (value: Enums.InputType) => value !== 'Password' && value !== 'Percent'
            ),
        },
        defaultValue: 'Login',
    },
    value: { control: { disable: true } },
    isError: { control: { disable: true } },
}

InputWithHookMock.args = {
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

InputWithHookMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: [ 'Password', 'Percent' ],
        },
        defaultValue: 'Password',
    },
    value: { control: { disable: true } },
    isError: { control: { disable: true } },
}
