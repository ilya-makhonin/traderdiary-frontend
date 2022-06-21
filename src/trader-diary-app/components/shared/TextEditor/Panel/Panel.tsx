import * as React from 'react'

import {
    Icon,
    Button,

    GlobalUtil,
} from 'trader-diary-app'

import { BlockType, InlineStyle } from '../Editor/config'
import { useEditorApi } from '../Editor'

import PanelStyles from './PanelStyles'

export type PanelProps = {
    onExport: (value: string) => void
}

const Panel: React.FC<PanelProps> = (props: PanelProps): React.ReactElement<PanelProps> => {
    const classes = PanelStyles()

    const {
        toggleBlockType,
        currentBlockType,
        toggleInlineStyle,
        hasInlineStyle,
        addLink,
        toHtml,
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
            <button
                className={GlobalUtil.classNames(
                    classes['tool-panel__item'],
                    currentBlockType === BlockType.cite && classes['tool-panel__item_active']
                )}
                onMouseDown={(e) => {
                    e.preventDefault()
                    toggleBlockType(BlockType.cite)
                }}
            >
                Сноска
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

            <button
                className={classes['tool-panel__item']}
                onClick={() => props.onExport(toHtml())}
            >
                Print
            </button>
        </div>
    )
}

export default Panel

/**
 * <button
                    key={value}
                    className={GlobalUtil.classNames(
                        classes['tool-panel__item'],
                        hasInlineStyle(value) && classes['tool-panel__item_active']
                    )}
                    onMouseDown={(e) => {
                        e.preventDefault()
                        toggleInlineStyle(value)
                    }}
                >
                    { value }
                </button>
 */