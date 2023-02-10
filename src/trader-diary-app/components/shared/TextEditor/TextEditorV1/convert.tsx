/* eslint-disable jsx-a11y/heading-has-content */
import * as React from 'react'
import { convertFromHTML, convertToHTML } from 'draft-convert'
import { CUSTOM_STYLE_MAP, BlockType, EntityType, InlineStyle, InlineColorStyle } from './Editor/config'

export const stateToHTML = convertToHTML<InlineStyle | InlineColorStyle, BlockType>({
    styleToHTML: (style) => {
        switch (style) {
            case InlineStyle.BOLD:
                return <strong />
            case InlineStyle.ITALIC:
                return <em />
            case InlineStyle.UNDERLINE:
                return (
                    <span className={'underline'} style={{ textDecoration: 'underline' }} />
                )
            case InlineColorStyle.BLACK:
                return (
                    <span
                        className={InlineColorStyle.BLACK}
                        style={CUSTOM_STYLE_MAP[InlineColorStyle.BLACK]}
                    />
                )
            case InlineColorStyle.WHITE:
                return (
                    <span
                        className={InlineColorStyle.WHITE}
                        style={CUSTOM_STYLE_MAP[InlineColorStyle.WHITE]}
                    />
                )
            case InlineColorStyle.RED:
                return (
                    <span
                        className={InlineColorStyle.RED}
                        style={CUSTOM_STYLE_MAP[InlineColorStyle.RED]}
                    />
                )
            case InlineColorStyle.ORANGE:
                return (
                    <span
                        className={InlineColorStyle.ORANGE}
                        style={CUSTOM_STYLE_MAP[InlineColorStyle.ORANGE]}
                    />
                )
            case InlineColorStyle.YELLOW:
                return (
                    <span
                        className={InlineColorStyle.YELLOW}
                        style={CUSTOM_STYLE_MAP[InlineColorStyle.YELLOW]}
                    />
                )
            case InlineColorStyle.GREEN:
                return (
                    <span
                        className={InlineColorStyle.GREEN}
                        style={CUSTOM_STYLE_MAP[InlineColorStyle.GREEN]}
                    />
                )
            case InlineColorStyle.BLUE:
                return (
                    <span
                        className={InlineColorStyle.BLUE}
                        style={CUSTOM_STYLE_MAP[InlineColorStyle.BLUE]}
                    />
                )
            case InlineColorStyle.PURPLE:
                return (
                    <span
                        className={InlineColorStyle.PURPLE}
                        style={CUSTOM_STYLE_MAP[InlineColorStyle.PURPLE]}
                    />
                )
            case InlineStyle.ACCENT:
                return (
                    <span
                        className={'accent'}
                        style={CUSTOM_STYLE_MAP[InlineStyle.ACCENT]}
                    />
                )
            default:
                return null
        }
    },
    blockToHTML: (block) => {
        switch (block.type) {
            case BlockType.cite:
                return <cite />
            case BlockType.h1:
                return <h1 />
            case BlockType.h2:
                return <h2 />
            case BlockType.h3:
                return <h3 />
            case BlockType.h4:
                return <h4 />
            case BlockType.h5:
                return <h5 />
            case BlockType.h6:
                return <h6 />
            case BlockType.orderList:
                return {
                    element: <li />,
                    nest: <ol />,
                }
            case BlockType.list:
                return {
                    element: <li />,
                    nest: <ul />,
                }
            case BlockType.blockquote:
                return <blockquote />
            case BlockType.default:
                return <p />
            default:
                return null
        }
    },
    entityToHTML: (entity, originalText) => {
        if (entity.type === EntityType.link) {
            return <a href={entity.data.url}>{originalText}</a>
        }

        return originalText
    },
})

export const HTMLtoState = convertFromHTML<DOMStringMap, BlockType>({
    htmlToStyle: (nodeName, node, currentStyle) => {
        if (nodeName === 'strong') {
            return currentStyle.add(InlineStyle.BOLD)
        }

        if (nodeName === 'em') {
            return currentStyle.add(InlineStyle.ITALIC)
        }

        if (nodeName === 'span' && node.classList.contains('underline')) {
            return currentStyle.add(InlineStyle.UNDERLINE)
        }

        if (nodeName === 'span' && node.classList.contains(InlineColorStyle.BLACK)) {
            return currentStyle.add(InlineColorStyle.BLACK)
        }

        if (nodeName === 'span' && node.classList.contains(InlineColorStyle.WHITE)) {
            return currentStyle.add(InlineColorStyle.WHITE)
        }

        if (nodeName === 'span' && node.classList.contains(InlineColorStyle.RED)) {
            return currentStyle.add(InlineColorStyle.RED)
        }

        if (nodeName === 'span' && node.classList.contains(InlineColorStyle.ORANGE)) {
            return currentStyle.add(InlineColorStyle.ORANGE)
        }

        if (nodeName === 'span' && node.classList.contains(InlineColorStyle.YELLOW)) {
            return currentStyle.add(InlineColorStyle.YELLOW)
        }

        if (nodeName === 'span' && node.classList.contains(InlineColorStyle.GREEN)) {
            return currentStyle.add(InlineColorStyle.GREEN)
        }

        if (nodeName === 'span' && node.classList.contains(InlineColorStyle.BLUE)) {
            return currentStyle.add(InlineColorStyle.BLUE)
        }

        if (nodeName === 'span' && node.classList.contains(InlineColorStyle.PURPLE)) {
            return currentStyle.add(InlineColorStyle.PURPLE)
        }

        if (nodeName === 'span' && node.classList.contains('accent')) {
            return currentStyle.add(InlineStyle.ACCENT)
        }

        return currentStyle
    },
    /** Типизация пакета не предусматривает параметр last, но он есть */
    // @ts-ignore
    htmlToBlock(nodeName, node, last) {
        switch (nodeName) {
            case 'h1':
                return BlockType.h1
            case 'h2':
                return BlockType.h2
            case 'h3':
                return BlockType.h3
            case 'h4':
                return BlockType.h4
            case 'li':
                if (last === 'ol') {
                    return BlockType.orderList
                }
                return BlockType.list
            case 'blockquote':
                return BlockType.blockquote
            case 'cite':
                return BlockType.cite
            case 'div':
            case 'p':
                return BlockType.default
            default:
                return null
        }
    },
    htmlToEntity: (nodeName, node, createEntity) => {
        if (nodeName === 'a' && node.href) {
            return createEntity(EntityType.link, 'MUTABLE', { url: node.href })
        }

        return undefined
    },
})
