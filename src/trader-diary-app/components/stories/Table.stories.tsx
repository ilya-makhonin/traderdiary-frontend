import React from 'react'

import { Models } from 'trader-diary-models'

import { Note, Type } from '../shared/Table'

import { Story } from '@storybook/react'

export default { title: 'Table' }

export const NoteTableMock: Story<Type.NoteProps> = (args: Type.NoteProps): React.ReactElement<Element> => {
    return (
        <div
            style={{
                width: '100%',
                boxSizing: 'border-box',
                paddingTop: 10,
                paddingLeft: 20,
            }}
        >
            <Note {...args} />
        </div>
    )
}

NoteTableMock.args = {
    type: 'Default',
    dataList: [
        {
            id: 'NoteTableMock-DataList-Item-0',
            date: new Date(),
            noteText: 'Text',
        },
        {
            id: 'NoteTableMock-DataList-Item-1',
            date: new Date(),
            noteText: 'Text',
        },
        {
            id: 'NoteTableMock-DataList-Item-2',
            date: new Date(),
            noteText: 'Text',
        },
        {
            id: 'NoteTableMock-DataList-Item-3',
            date: new Date(),
            noteText: 'Text',
        },
        {
            id: 'NoteTableMock-DataList-Item-4',
            date: new Date(),
            noteText: 'Text',
        },
        {
            id: 'NoteTableMock-DataList-Item-5',
            date: new Date(),
            noteText: 'Text',
        },
        {
            id: 'NoteTableMock-DataList-Item-6',
            date: new Date(),
            noteText: 'Text',
        },
        {
            id: 'NoteTableMock-DataList-Item-7',
            date: new Date(),
            noteText: 'Text',
        },
    ],
}

NoteTableMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: [ 'Default' ],
        },
        defaultValue: 'Default',
    },
}
