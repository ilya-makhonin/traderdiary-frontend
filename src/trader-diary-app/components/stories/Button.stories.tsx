import React from 'react'

import Button from '../shared/Button/Button'
import Icon from '../shared/Icon/Icon'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

export default { title: 'Button' }

interface IState {
    isSelected: boolean,
}

export const ButtonMock: Story<Models.IButtonProps> = (args: Models.IButtonProps): React.ReactElement<Element> => {
    const [state, setState] = React.useState<IState>({
        isSelected: false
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
            <Button {...args} />
        </div>
    )
}

interface IButtonIconMockType extends Models.IIconProps, Omit<Omit<Models.IButtonProps, 'type'>, 'children'> {}

export const ButtonIconMock: Story<IButtonIconMockType> = (args: IButtonIconMockType): React.ReactElement<Element> => {
    const [state, setState] = React.useState<IState>({
        isSelected: false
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
            <Button
                type={'Icon'}
                isEnabled={args.isEnabled}
                isLoading={args.isLoading}
                onClick={args.onClick}
            >
                <Icon
                    type={args.type}
                    size={args.size}
                    rotate={args.rotate}
                />
            </Button>
        </div>
    )
}

ButtonMock.args = {
    type: 'Default',
    isEnabled: true,
    isLoading: true,
    children: 'Button',
    onClick: () => null,
}

ButtonMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: ['Default', 'FullWidth', 'FullWidthSlim'],
        },
        defaultValue: 'Default',
    }
}

ButtonIconMock.args = {
    type: 'CheckboxOn',
    isEnabled: true,
    isLoading: true,
    size: 'Large',
    rotate: 0,
    onClick: () => null,
}

ButtonIconMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: ['CheckboxOn', 'CheckboxOff'],
        },
        defaultValue: 'CheckboxOn',
    },
}
