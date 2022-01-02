import * as React from 'react'

import { GlobalUtil } from 'trader-diary-app'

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
            <button
                className={GlobalUtil.classNames(
                    classes['tool-panel__item'],
                    currentBlockType === BlockType.default && classes['tool-panel__item_active']
                )}
                onMouseDown={(e) => {
                    e.preventDefault()
                    toggleBlockType(BlockType.default)
                }}
            >
                Простой
            </button>

            {Object.values(InlineStyle).map((value) => (
                <button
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
            ))}

            <button
                className={classes['tool-panel__item']}
                onClick={() => {
                    const url = prompt('URL:')

                    if (url) {
                        addLink(url)
                    }
                }}
            >
                LINK
            </button>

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
