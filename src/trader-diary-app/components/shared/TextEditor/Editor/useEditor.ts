import * as React from 'react'
import {
    EditorState,
    RichUtils,
    CompositeDecorator,
    DraftEntityMutability,
    DraftHandleValue,
    KeyBindingUtil,
    getDefaultKeyBinding,
} from 'draft-js'

import {
    BlockType,
    InlineStyle,
    InlineColorStyle,
    EntityType,
    KeyCommand,
} from './config'

import { HTMLtoState, stateToHTML } from '../convert'

import LinkDecorator from '../Link'

type InputTextEditor = {
    value: string,
    isError: boolean,
}

export type EditorApi = {
    state: EditorState
    onChange: (state: EditorState) => void
    toggleBlockType: (blockType: BlockType) => void
    currentBlockType: BlockType
    toggleInlineStyle: (inlineStyle: InlineStyle | InlineColorStyle) => void
    hasInlineStyle: (inlineStyle: InlineStyle) => boolean
    addLink: (url: string) => void
    setEntityData: (entityKey: string, data: Record<string, string>) => void
    handleKeyCommand: (command: KeyCommand, editorState: EditorState) => DraftHandleValue
    handlerKeyBinding: (e: React.KeyboardEvent) => KeyCommand | null
    getColorByType: (color: string) => InlineColorStyle
    toHtml: () => string
    inputValue: InputTextEditor
    changeInputValue: (newValue: InputTextEditor) => void
}

const decorator = new CompositeDecorator([LinkDecorator])

export const useEditor = (html?: string, title?: string): EditorApi => {
    const [state, setState] = React.useState<EditorState>(() =>
        html
            ? EditorState.createWithContent(HTMLtoState(html), decorator)
            : EditorState.createEmpty(decorator)
    )

    const toggleBlockType = React.useCallback((blockType: BlockType) => {
        setState((currentState) => RichUtils.toggleBlockType(currentState, blockType))
    }, [])

    const currentBlockType = React.useMemo(() => {
        /* Шаг 1 */
        const selection = state.getSelection()
        /* Шаг 2 */
        const content = state.getCurrentContent()
        /* Шаг 3 */
        const block = content.getBlockForKey(selection.getStartKey())
        /* Шаг 4 */
        return block.getType() as BlockType
    }, [ state ])

    const toggleInlineStyle = React.useCallback((inlineStyle: InlineStyle | InlineColorStyle) => {
        setState((currentState) => RichUtils.toggleInlineStyle(currentState, inlineStyle))
    }, [])

    const hasInlineStyle = React.useCallback((inlineStyle: InlineStyle) => {
        /* Получаем иммутабельный Set с ключами стилей */
        const currentStyle = state.getCurrentInlineStyle()
        /* Проверяем содержится ли там переданный стиль */
        return currentStyle.has(inlineStyle)
    }, [state])

    const addEntity = React.useCallback((entityType: EntityType, data: Record<string, string>, mutability: DraftEntityMutability) => {
        setState((currentState) => {
            /* Получаем текущий контент */
            const contentState = currentState.getCurrentContent()
            /* Создаем Entity с данными */
            const contentStateWithEntity = contentState.createEntity(entityType, mutability, data)
            /* Получаем уникальный ключ Entity */
            const entityKey = contentStateWithEntity.getLastCreatedEntityKey()
            /* Обьединяем текущее состояние с новым */
            const newState = EditorState.set(currentState, { currentContent: contentStateWithEntity })
            /* Вставляем ссылку в указанное место */
            return RichUtils.toggleLink(newState, newState.getSelection(), entityKey)
        })
    }, [])

    const setEntityData = React.useCallback((entityKey, data) => {
        setState((currentState) => {
            /* Получаем текущий контент */
            const content = currentState.getCurrentContent()
            /* Объединяем текущие данные Entity с новыми */
            const contentStateUpdated = content.mergeEntityData(
                entityKey,
                data,
            )
            /* Обновляем состояние редактора с указанием типа изменения */
            return EditorState.push(currentState, contentStateUpdated, 'apply-entity')
        })
    }, [])

    const addLink = React.useCallback((url) => {
        addEntity(EntityType.link, { url }, 'MUTABLE')
    }, [addEntity])

    const handleKeyCommand = React.useCallback((command: KeyCommand, editorState: EditorState) => {
        if (command === 'accent') {
            toggleInlineStyle(InlineStyle.ACCENT)
            return 'handled'
        }

        const newState = RichUtils.handleKeyCommand(editorState, command)

        if (newState) {
            setState(newState)
            return 'handled'
        }

        return 'not-handled'
    }, [toggleInlineStyle])

    const handlerKeyBinding = React.useCallback((e: React.KeyboardEvent) => {
        /* Проверяем нажата ли клавиша q + ctrl/cmd */
        if (e.keyCode === 77 && KeyBindingUtil.hasCommandModifier(e)) {
            return 'accent'
        }

        return getDefaultKeyBinding(e)
    }, [])

    const getColorByType = (color: string): InlineColorStyle => {
        const result: InlineColorStyle | undefined = Object.values(InlineColorStyle).find((value: InlineColorStyle) => {
            return value === color
        })

        return result
            ? result
            : InlineColorStyle.BLACK
    }

    const toHtml = React.useCallback(
        () => stateToHTML(state.getCurrentContent()),
        [state]
    )

    const [inputValue, changeInputValue] = React.useState<InputTextEditor>({
        value: title ? title : '',
        isError: false,
    })

    return React.useMemo(() => ({
        state,
        onChange: setState,
        toggleBlockType,
        currentBlockType,
        toggleInlineStyle,
        hasInlineStyle,
        addLink,
        setEntityData,
        handleKeyCommand,
        handlerKeyBinding,
        getColorByType,
        toHtml,
        inputValue,
        changeInputValue,
    }), [
        state,
        toggleBlockType,
        currentBlockType,
        toggleInlineStyle,
        hasInlineStyle,
        addLink,
        setEntityData,
        handleKeyCommand,
        handlerKeyBinding,
        getColorByType,
        toHtml,
        inputValue,
        changeInputValue,
    ])
}
