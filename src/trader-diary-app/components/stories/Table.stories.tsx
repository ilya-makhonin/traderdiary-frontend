import React from 'react'

import { Models } from 'trader-diary-models'

import { Goal, Note, Library, Type } from '../shared/Table'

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
            title: 'Title',
            comment: 'Text',
            fileInfoList: null,
        },
        {
            id: 'NoteTableMock-DataList-Item-1',
            date: new Date(),
            title: 'Title',
            comment: 'Text',
            fileInfoList: null,
        },
        {
            id: 'NoteTableMock-DataList-Item-2',
            date: new Date(),
            title: 'Title',
            comment: 'Text',
            fileInfoList: null,
        },
        {
            id: 'NoteTableMock-DataList-Item-3',
            date: new Date(),
            title: 'Title',
            comment: 'Text',
            fileInfoList: null,
        },
        {
            id: 'NoteTableMock-DataList-Item-4',
            date: new Date(),
            title: 'Title',
            comment: 'Text',
            fileInfoList: null,
        },
        {
            id: 'NoteTableMock-DataList-Item-5',
            date: new Date(),
            title: 'Title',
            comment: 'Text',
            fileInfoList: null,
        },
        {
            id: 'NoteTableMock-DataList-Item-6',
            date: new Date(),
            title: 'Title',
            comment: 'Text',
            fileInfoList: null,
        },
        {
            id: 'NoteTableMock-DataList-Item-7',
            date: new Date(),
            title: 'Title',
            comment: 'Text',
            fileInfoList: null,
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

export const LibraryTableMock: Story<Type.LibraryProps> = (args: Type.LibraryProps): React.ReactElement<Element> => {
    return (
        <div
            style={{
                width: '100%',
                boxSizing: 'border-box',
                paddingTop: 10,
                paddingLeft: 20,
            }}
        >
            <Library {...args} />
        </div>
    )
}

LibraryTableMock.args = {
    type: 'Default',
    dataList: [
        {
            id: 'NoteTableMock-DataList-Item-0',
            author: 'Author',
            title: 'Book name',
            isRead: true,
        },
        {
            id: 'NoteTableMock-DataList-Item-1',
            author: 'Author',
            title: 'Book name',
            isRead: false,
        },
        {
            id: 'NoteTableMock-DataList-Item-2',
            author: 'Author',
            title: 'Book name',
            isRead: true,
        },
        {
            id: 'NoteTableMock-DataList-Item-3',
            author: 'Author',
            title: 'Book name',
            isRead: false,
        },
        {
            id: 'NoteTableMock-DataList-Item-4',
            author: 'Author',
            title: 'Book name',
            isRead: true,
        },
        {
            id: 'NoteTableMock-DataList-Item-5',
            author: 'Author',
            title: 'Book name',
            isRead: false,
        },
        {
            id: 'NoteTableMock-DataList-Item-6',
            author: 'Author',
            title: 'Book name',
            isRead: true,
        },
        {
            id: 'NoteTableMock-DataList-Item-7',
            author: 'Author',
            title: 'Book name',
            isRead: false,
        },
    ],
}

LibraryTableMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: [ 'Default' ],
        },
        defaultValue: 'Default',
    },
}

export const GoalTableMock: Story<Type.GoalProps> = (args: Type.GoalProps): React.ReactElement<Element> => {
    return (
        <div
            style={{
                width: '100%',
                boxSizing: 'border-box',
                paddingTop: 10,
                paddingLeft: 20,
            }}
        >
            <Goal {...args} />
        </div>
    )
}

GoalTableMock.args = {
    type: 'Default',
    dataList: [],
}

GoalTableMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: [ 'Default' ],
        },
        defaultValue: 'Default',
    },
}
