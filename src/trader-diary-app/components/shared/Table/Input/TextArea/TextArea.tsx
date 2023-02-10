import React from 'react'

import { TextAreaProps } from '../../type'

import TextAreaStyles from './TextAreaStyles'

const renderDefault = (props: TextAreaProps): React.ReactElement<TextAreaProps> => {
    const classes = TextAreaStyles()

    const [value, changeValue] = React.useState<string>(props.value)
    const textareaRef: React.MutableRefObject<HTMLTextAreaElement | null> = React.useRef(null)

    React.useEffect(() => {
        if (textareaRef.current && props.isFocus !== false) {
            textareaRef.current.focus()
            textareaRef.current.setSelectionRange(
                textareaRef.current.value.length,
                textareaRef.current.value.length,
            )
        }
    })

    return (
        <label className={classes.default}>
            <textarea
                className={classes.defaultTextArea}
                ref={textareaRef}
                value={value}
                placeholder={props.placeholder}
                onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) => {
                    changeValue(event.target.value)
                }}
                onFocus={props.onFocus}
                onBlur={props.onBlur}
                onKeyDown={(event: React.KeyboardEvent<HTMLTextAreaElement>) => {
                    if (!event.shiftKey && event.key === 'Enter') {
                        props.onSave(value.trim())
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
