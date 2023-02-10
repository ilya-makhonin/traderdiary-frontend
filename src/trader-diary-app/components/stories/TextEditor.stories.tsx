import React from 'react'

import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

import { defaultValues } from '../../common/DefaultValues'
import { TextEditor } from '../shared/TextEditor'

export default { title: 'TextEditor' }

export const TextEditorMock: Story<Models.ITextEditorProps> = (args: Models.ITextEditorProps): React.ReactElement<Element> => {
    const ref = React.useRef<HTMLDivElement | null>(null)
    const dataTextEditor: any = `{
        "blocks":[
          {
            "key":"637gr",
            "text":"Initialized from content state.",
            "type":"unstyled",
            "depth":0,
            "inlineStyleRanges":[
              {
                "offset":0,
                "length":11,
                "style":"BOLD"
              },
              {
                "offset":17,
                "length":7,
                "style":"UNDERLINE"
              },
              {
                "offset":25,
                "length":5,
                "style":"color-rgb(97,189,109)"
              }
            ],
            "entityRanges":[],
            "data":{}
          },
          {
            "key":"7dnod",
            "text":"GJHGJGJghjgjhghjb",
            "type":"unstyled",
            "depth":0,
            "inlineStyleRanges":[],
            "entityRanges":[],
            "data":{}
          }
        ],
        "entityMap":{}
    }`

    return (
        <div
            style={{
                width: '100%',
                height: 500,
                boxSizing: 'border-box',
                paddingTop: 10,
                paddingLeft: 20,
            }}
        >
            <TextEditor
                type={'Default'}
                title={''}
                data={dataTextEditor}
                panelOptionList={null}
                onChange={(value) => {
                    if (ref.current) {
                        ref.current.innerText = JSON.stringify(value)
                    }
                }}
                onBlur={(value) => {
                    if (ref.current) {
                        ref.current.innerText = JSON.stringify(value)
                    }
                }}
                onClose={() => null}
                onSave={() => null}
            />
            <div
                style={{
                    width: '100%',
                    paddingTop: 10,
                    marginTop: 20,
                    borderTop: '1px solid black',
                }}
            >
                <div ref={ref} />
            </div>
        </div>
    )
}

TextEditorMock.args = {
    type: 'Default',
    data: '',
    panelOptionList: null,
    onSave: (data: any) => null,
    onClose: () => null,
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
