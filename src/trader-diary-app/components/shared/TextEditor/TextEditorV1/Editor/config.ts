import Immutable from 'immutable'
import {
    DefaultDraftBlockRenderMap,
    DraftEditorCommand,
} from 'draft-js'

export type KeyCommand = DraftEditorCommand | 'accent'

export enum BlockType {
    /* Заголовки */
    h1 = 'header-one',
    h2 = 'header-two',
    h3 = 'header-three',
    h4 = 'header-four',
    h5 = 'header-five',
    h6 = 'header-six',
    /* Цитата */
    blockquote = 'blockquote',
    /* Блок с кодом */
    code = 'code-block',
    /* Список */
    list = 'unordered-list-item',
    /* Нумерованный список */
    orderList = 'ordered-list-item',
    /* Сноска */
    cite = 'cite',
    /* Простой текст */
    default = 'unstyled',
}

export enum InlineStyle {
    BOLD = 'BOLD',
    ITALIC = 'ITALIC',
    UNDERLINE = 'UNDERLINE',
    ACCENT = 'ACCENT' // код нашего произвольного стиля
}

export enum InlineColorStyle {
    BLACK = '#000000',
    WHITE = '#FFFFFF',
    RED = '#B80000',
    ORANGE = '#DB3E00',
    YELLOW = '#FCCB00',
    GREEN = '#008B02',
    BLUE = '#004DCF',
    PURPLE = '#5300EB',
}

export enum EntityType {
    link = 'link',
}

const CUSTOM_BLOCK_RENDER_MAP = Immutable.Map({
    [BlockType.cite]: {
        element: 'cite',
    },
})

export const CUSTOM_STYLE_MAP = {
    [InlineStyle.ACCENT]: {
        backgroundColor: '#F7F6F3',
        color: '#A41E68',
    },
    [InlineColorStyle.BLACK]: {
        color: InlineColorStyle.BLACK,
    },
    [InlineColorStyle.WHITE]: {
        color: InlineColorStyle.WHITE,
    },
    [InlineColorStyle.RED]: {
        color: InlineColorStyle.RED,
    },
    [InlineColorStyle.ORANGE]: {
        color: InlineColorStyle.ORANGE,
    },
    [InlineColorStyle.YELLOW]: {
        color: InlineColorStyle.YELLOW,
    },
    [InlineColorStyle.GREEN]: {
        color: InlineColorStyle.GREEN,
    },
    [InlineColorStyle.BLUE]: {
        color: InlineColorStyle.BLUE,
    },
    [InlineColorStyle.PURPLE]: {
        color: InlineColorStyle.PURPLE,
    },
}

export const BLOCK_RENDER_MAP = DefaultDraftBlockRenderMap.merge(CUSTOM_BLOCK_RENDER_MAP)
