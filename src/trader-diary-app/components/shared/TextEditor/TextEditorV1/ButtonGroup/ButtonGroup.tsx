import React from 'react'

import { Button } from 'trader-diary-app'

import { useEditorApi } from '../Editor'

import ButtonGroupStyles from './ButtonGroupStyles'

type ExportData = {
    title: string,
    text: string,
}

export type ButtonGroupProps = {
    onClickSave: (value: ExportData) => void,
    onClickClose: () => void,
}

const ButtonGroup: React.FC<ButtonGroupProps> = (props: ButtonGroupProps): React.ReactElement<ButtonGroupProps> => {
    const classes = ButtonGroupStyles()
    const {
        inputValue,
        toHtml,
        changeInputValue,
    } = useEditorApi()

    return (
        <div className={classes.container}>
            <div className={classes.buttonGroup}>
                <Button
                    type={'SmallLight'}
                    isEnabled={true}
                    isLoading={false}
                    onClick={() => props.onClickClose()}
                >
                    Отмена
                </Button>
                <Button
                    type={'SmallLink'}
                    isEnabled={true}
                    isLoading={false}
                    onClick={() => {
                        if (inputValue.value.length === 0) {
                            changeInputValue({ ...inputValue, isError: true })
                            return
                        }

                        props.onClickSave({
                            title: inputValue.value,
                            text: toHtml(),
                        })
                    }}
                >
                    Сохранить
                </Button>
            </div>
        </div>
    )
}

export default ButtonGroup
