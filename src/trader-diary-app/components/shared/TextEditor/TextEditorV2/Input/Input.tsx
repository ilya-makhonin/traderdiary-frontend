import React from 'react'

import { Input } from 'trader-diary-app'
import { InputProps } from './type'

import ButtonGroupStyles from './InputStyles'

const InputTextEditor: React.FC<InputProps> = (props: InputProps): React.ReactElement<InputProps> => {
    const classes = ButtonGroupStyles()

    return (
        <div className={classes.container}>
            <Input
                type={'TextEditor'}
                value={props.value}
                placeholder={'Заголовок'}
                label={''}
                onChange={(value: string) => props.onChange(value)}
                isError={props.isError}
                checkError={() => null}
            />
        </div>
    )
}

export default InputTextEditor
