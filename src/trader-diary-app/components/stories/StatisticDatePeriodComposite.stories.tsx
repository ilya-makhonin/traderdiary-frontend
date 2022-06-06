import React from 'react'

import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

import { defaultValues } from '../../common/DefaultValues'
import StatisticDatePeriodComposite from '../composite/StatisticDatePeriodComposite/StatisticDatePeriodComposite'

export default { title: 'StatisticDatePeriodComposite' }

export const StatisticDatePeriodCompositeMock: Story<Models.IStatisticDatePeriodCompositeProps>  = (args: Models.IStatisticDatePeriodCompositeProps): React.ReactElement<Element> => {
    return (
        <div
            style={{
                width: '100%',
                boxSizing: 'border-box',
                paddingTop: 10,
                paddingLeft: 20,
            }}
        >
            <StatisticDatePeriodComposite {...args} />
        </div>
    )
}

StatisticDatePeriodCompositeMock.args = {
    type: 'Default',
    startDate: null,
    endDate: null,
    onChangeStartDate: (newDate: Date) => null,
    onChangeEndDate: (newDate: Date) => null,
    onClickConfirm: () => null,
    onClickClose: () => null,
}

StatisticDatePeriodCompositeMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: [],
        },
        defaultValue: '',
    },
}
