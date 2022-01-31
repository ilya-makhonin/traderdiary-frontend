import React from 'react'

import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

import { defaultValues } from '../../common/DefaultValues'
import TextEditor from '../shared/TextEditor/TextEditor'

export default { title: 'TextEditor' }

export const TextEditorMock: Story<Models.ITextEditorProps> = (args: Models.ITextEditorProps): React.ReactElement<Element> => {
    const ref = React.useRef<HTMLDivElement | null>(null)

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
                onExport={(value: string) => {
                    if (ref.current) {
                        ref.current.innerHTML = value
                    }
                }}
            />
            <div
                style={{
                    width: '100%',
                    marginTop: 20,
                }}
            >
                <div ref={ref} />
            </div>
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
            options: defaultValues.TextEditorTypeList,
        },
        defaultValue: 'Default',
    },
}
