import React from 'react'

import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

import { defaultValues } from '../../common/DefaultValues'
import DatepickerPeriod from '../shared/Datepicker/DatepickerPeriod'

export default { title: 'DatepickerPeriod' }

interface IState {
    startDate: Date | null,
    endDate: Date | null,
}

export const DatepickerPeriodMock: Story<Models.IDatepickerPeriodProps>  = (args: Models.IDatepickerPeriodProps): React.ReactElement<Element> => {
    const [state, setState] = React.useState<IState>({
        startDate: args.startDate,
        endDate: args.endDate,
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
            <DatepickerPeriod
                {...args}
                startDate={state.startDate}
                endDate={state.endDate}
                onChangeStartDate={(newDate: Date | null) => {
                    setState({
                        ...state,
                        startDate: newDate,
                    })
                }}
                onChangeEndDate={(newDate: Date | null) => {
                    setState({
                        ...state,
                        endDate: newDate,
                    })
                }}
            />
        </div>
    )
}

DatepickerPeriodMock.args = {
    type: 'WithCalendar',
    isEnabled: true,
    startDate: new Date(),
    endDate: null,
    onChangeStartDate: (newDate: Date | null) => null,
    onChangeEndDate: (newDate: Date | null) => null,
}

DatepickerPeriodMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: [],
        },
        defaultValue: 'Default',
    },
}
