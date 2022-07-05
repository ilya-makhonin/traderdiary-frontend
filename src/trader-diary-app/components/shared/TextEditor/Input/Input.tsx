import React from 'react'

import { Input } from 'trader-diary-app'

import { useEditorApi } from '../Editor'

import ButtonGroupStyles from './InputStyles'

const ButtonGroup: React.FC = (): React.ReactElement => {
    const classes = ButtonGroupStyles()
    const {
        inputValue,
        changeInputValue,
    } = useEditorApi()

    return (
        <div className={classes.container}>
            <Input
                type={'TextEditor'}
                value={inputValue.value}
                placeholder={'Заголовок'}
                label={''}
                onChange={(value: string) => changeInputValue({
                    isError: false,
                    value: value,
                })}
                isError={inputValue.isError}
                checkError={() => null}
            />
        </div>
    )
}

export default ButtonGroup
