import React from 'react'

import { NoteRow, NoteRowProps } from '../shared/Table/Note/NoteRow'

import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

export default { title: 'Table' }

export const NoteTableMock: Story<NoteRowProps> = (args: NoteRowProps): React.ReactElement<Element> => {
    return (
        <div
            style={{
                width: '100%',
                boxSizing: 'border-box',
                paddingTop: 10,
                paddingLeft: 20,
            }}
        >
            <NoteRow {...args} />
        </div>
    )
}

NoteTableMock.args = {
    date: new Date(),
    note: '',
    isColor: true,
}

NoteTableMock.argTypes = {}
