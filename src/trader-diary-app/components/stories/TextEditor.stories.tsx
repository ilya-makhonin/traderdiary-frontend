import React from 'react'

import TextEditor from '../shared/TextEditor/TextEditor'

import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

export default { title: 'TextEditor' }

export const TextEditorMock: Story<Models.ITextEditorProps> = (args: Models.ITextEditorProps): React.ReactElement<Element> => {
    return (
        <div
            style={{
                width: '100%',
                boxSizing: 'border-box',
                paddingTop: 10,
                paddingLeft: 20,
            }}
        >
            <TextEditor
                { ...args }
                html={args.html && args.html.length ? args.html : undefined}
            />
        </div>
    )
}

TextEditorMock.args = {
    type: 'Default',
    onExport: (value: string) => null,
    html: '',
}

TextEditorMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: [ 'Default' ],
        },
        defaultValue: 'Default',
    },
}
