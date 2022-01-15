import React from 'react'

import {Models} from 'trader-diary-models'

import { Story } from '@storybook/react'

import { defaultValues } from '../../common/DefaultValues'
import Diagram from '../shared/Diagram/Diagram'

export default { title: 'Diagram' }

export const DiagramMock: Story<Models.IDiagramProps> = (args: Models.IDiagramProps): React.ReactElement<Element> => {

    return (
        <div
            style={{
                width: '100%',
                boxSizing: 'border-box',
                paddingTop: 10,
                paddingLeft: 20,
            }}
        >
            <Diagram {...args} />
        </div>
    )
}

DiagramMock.args = {
    type: 'Default',
    dataList: [
        {title: 'Балансное перекрытие', value: 5},
        {title: 'Убыточные сделки', value: 5},
        {title: 'Общий убыток', value: 5},
        {title: 'Прибыльные сделки ', value: 10},
        {title: 'Общая прибыль', value: 2},
    ],
}

DiagramMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: defaultValues.DiagramTypeList,
        },
        defaultValue: 'Default',
    },
}
