import React from 'react'

import { Enums } from 'trader-diary-enums'
import {Models} from 'trader-diary-models'

import { Story } from '@storybook/react'

import Diagram from '../shared/Diagram/Diagram'

export default { title: 'Diagram' }

interface IState {
    value: string,
}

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
            <Diagram
                {...args}
            />
        </div>
    )
}

DiagramMock.args = {
    type: 'Default',
    data: [
        {title: 'Балансное перекрытие', value: 5},
        {title: 'Убыточные сделки', value: 5},
        {title: 'Общий убыток', value: 5},
        {title: 'Прибыльные сделки ', value: 10},
        {title: 'Общая прибыль', value: 2},
    ]
}

DiagramMock.argTypes = {
    type: {
        control: { disable: true }
    },
}
