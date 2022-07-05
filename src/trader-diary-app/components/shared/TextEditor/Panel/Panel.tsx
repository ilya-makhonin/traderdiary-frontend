import * as React from 'react'
import { GithubPicker, GithubPickerProps, ColorResult } from 'react-color'

import {
    Icon,
    Button,

    GlobalUtil,
} from 'trader-diary-app'

import {
    BlockType,
    InlineStyle,
    InlineColorStyle,
} from '../Editor/config'

import { useEditorApi } from '../Editor'

import PanelStyles from './PanelStyles'

const Panel: React.FC= (): React.ReactElement => {
    const classes = PanelStyles()

    const {
        toggleBlockType,
        currentBlockType,
        toggleInlineStyle,
        hasInlineStyle,
        addLink,
        getColorByType,
    } = useEditorApi()

    return (
        <div className={classes['tool-panel']}>
            <button
                className={GlobalUtil.classNames(
                    classes['tool-panel__item'],
                    currentBlockType === BlockType.h1 && classes['tool-panel__item_active']
                )}
                onMouseDown={(e) => {
                    e.preventDefault()
                    toggleBlockType(BlockType.h1)
                }}
            >
                Заголовок
            </button>
            <button
                className={GlobalUtil.classNames(
                    classes['tool-panel__item'],
                    currentBlockType === BlockType.h2 && classes['tool-panel__item_active']
                )}
                onMouseDown={(e) => {
                    e.preventDefault()
                    toggleBlockType(BlockType.h2)
                }}
            >
                Подзаголовок
            </button>

            {Object.values(InlineStyle).filter((value: InlineStyle) => value !== InlineStyle.ACCENT).map((value: InlineStyle) => (
                <div
                    className={GlobalUtil.classNames(
                        classes['tool-panel__item'],
                        hasInlineStyle(value) && classes['tool-panel__item_active']
                    )}
                    key={value}
                >
                    <Button
                        type={'Icon'}
                        onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                            event.preventDefault()
                            toggleInlineStyle(value)
                        }}
                        isEnabled={true}
                        isLoading={false}
                    >
                        <Icon
                            type={
                                value === InlineStyle.BOLD
                                    ? 'TextEditorBold'
                                    : value === InlineStyle.ITALIC
                                       ? 'TextEditorItalic'
                                       : 'TextEditorUnderline'
                            }
                            size={'Small'}
                        />
                    </Button>
                </div>
            ))}

            <div
                className={GlobalUtil.classNames(
                    classes['tool-panel__item'],
                    currentBlockType === BlockType.cite && classes['tool-panel__item_active']
                )}
            >
                <Button
                        type={'Icon'}
                        onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                            event.preventDefault()
                            toggleBlockType(BlockType.cite)
                        }}
                        isEnabled={true}
                        isLoading={false}
                    >
                        <Icon
                            type={'TextEditorBlockquote'}
                            size={'Small'}
                        />
                    </Button>
            </div>

            <div className={classes['tool-panel__item']}>
                <Button
                    type={'Icon'}
                    onClick={() => {
                        const url = prompt('URL:')

                        if (url) {
                            addLink(url)
                        }
                    }}
                    isEnabled={true}
                    isLoading={false}
                >
                    <Icon
                        type={'TextEditorLink'}
                        size={'Small'}
                    />
                </Button>
            </div>

            <GithubPicker
                colors={Object.values(InlineColorStyle)}
                onChange={(color: ColorResult, event: React.ChangeEvent<HTMLInputElement>) => {
                    event.persist()
                    setTimeout(() => toggleInlineStyle(getColorByType(color.hex.toUpperCase())), 0)
                    
                }}
                triangle={'hide'}
            />
        </div>
    )
}

export default Panel
