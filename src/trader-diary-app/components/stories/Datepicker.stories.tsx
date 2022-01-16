import React from 'react'

import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

import { defaultValues } from '../../common/DefaultValues'
import Datepicker from '../shared/Datepicker/Datepicker'

export default { title: 'Datepicker' }

interface IState {
    selectedDate: Date | null,
}

export const DatepickerMock: Story<Models.IDatepickerProps>  = (args: Models.IDatepickerProps): React.ReactElement<Element> => {
    const [state, setState] = React.useState<IState>({
        selectedDate: args.selectedDate,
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
            <Datepicker
                {...args}
                selectedDate={state.selectedDate}
                onChange={(newDate: Date | null) => setState({ selectedDate: newDate })}
            />
        </div>
    )
}

DatepickerMock.args = {
    type: 'Default',
    isEnabled: true,
    selectedDate: new Date(),
    onChange: (newDate: Date | null) => null,
}

DatepickerMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: defaultValues.DatepickerTypeList,
        },
        defaultValue: 'Default',
    },
}
