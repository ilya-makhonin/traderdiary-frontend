import React from 'react'

import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

import { defaultValues } from '../../common/DefaultValues'
import Checkbox from '../shared/Checkbox/Checkbox'

export default { title: 'Checkbox' }

interface IState {
    isSelected: boolean,
}

export const CheckboxMock: Story<Models.ICheckboxProps>  = (args: Models.ICheckboxProps): React.ReactElement<Element> => {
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
            <Checkbox {...args} />
        </div>
    )
}

CheckboxMock.args = {
    type: 'Default',
    isEnabled: true,
    isSelected: false,
    onTap: (isSelected: boolean) => null,
}

CheckboxMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: defaultValues.CheckboxTypeList,
        },
        defaultValue: 'Default',
    },
}
