import React from 'react'

import { TextAreaProps } from '../../type'

import TextAreaStyles from './TextAreaStyles'

const renderDefault = (props: TextAreaProps): React.ReactElement<TextAreaProps> => {
    const classes = TextAreaStyles()

    const [value, changeValue] = React.useState<string>(props.value)

    return (
        <label className={classes.default}>
            <textarea
                className={classes.defaultTextArea}
                value={value}
                onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) => {
                    changeValue(event.target.value)
                }}
                onFocus={props.onFocus}
                onBlur={props.onBlur}
                onKeyDown={(event: React.KeyboardEvent<HTMLTextAreaElement>) => {
                    if (!event.shiftKey && event.key === 'Enter') {
                        props.onSave(value)
                    }
                }}
            />
        </label>
    )
}

export const TextArea: React.FunctionComponent<TextAreaProps> = (props: TextAreaProps): React.ReactElement<TextAreaProps> => {
    switch (props.type) {
        case 'Default':
            return renderDefault(props)
        default:
            return renderDefault(props)
    }
}
