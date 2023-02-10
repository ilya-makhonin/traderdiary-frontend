import React from 'react'

import { Button } from 'trader-diary-app'
import { Type } from '../..'

import ButtonGroupStyles from './ButtonGroupStyles'

export type ExportData = {
    title: string,
    text: string,
}

export type ButtonGroupProps = {
    title: string,
    text: Type.IEditorState | null,
    onClickSave: (value: ExportData) => void,
    onClickClose: () => void,
    onChangeIsTitleError: (isError: boolean) => void,
}

const ButtonGroup: React.FC<ButtonGroupProps> = (props: ButtonGroupProps): React.ReactElement<ButtonGroupProps> => {
    const classes = ButtonGroupStyles()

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
                        if (props.title.length === 0) {
                            props.onChangeIsTitleError(true)
                            return
                        }

                        props.onClickSave({
                            title: props.title,
                            text: props.text
                                ? JSON.stringify(props.text)
                                : '',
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
