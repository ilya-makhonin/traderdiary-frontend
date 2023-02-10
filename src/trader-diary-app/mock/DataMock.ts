import mainImage from './resource/image.png'

const UUID = '6cc74752-8fff-438a-9dd2-4414338b37b6'

export interface IMainBillItem {
    id: string,
    title: string,
}

interface IMainItem {
    goal: string,
    image: string,
    billList: Array<IMainBillItem>,
}

export interface IFileInfoItem {
    id: string,
    name: string,
}

interface IExchangeItem {
    id: string,
    amount: number,
    inPrice: number | null,
    inDate: Date | null,
    outPrice: number | null,
    outDate: Date | null,
    inSum: number | null,
    outSum: number | null,
}

export interface IPositionItem {
    id: string,
    date: Date,
    ticker: string,
    currency: string,
    isShort: boolean,
    leverage: number,
    comment: string,
    commentTitle: string,
    inDate: Date,
    outDate: Date,
    result: number,
    percent: number,
    amount: number,
    inAmount: number,
    outAmount: number,
    inPrice: number,
    outPrice: number,
    inSum: number,
    outSum: number,
    fee: number,
    fileInfoList: IFileInfoItem[] | null,
    exchangeList: IExchangeItem[] | null,
}

interface IArchiveExchangeResponseItem {
    id: string,
    amount: number,
    inPrice: number | null,
    inDate: Date | null,
    outPrice: number | null,
    outDate: Date | null,
    inSum: number | null,
    outSum: number | null,
}

interface IArchiveResponseItem {
    id: string,
    date: Date,
    ticker: string,
    currency: string,
    isShort: boolean,
    leverage: number,
    comment: string,
    commentTitle: string,
    fileInfoList: IFileInfoItem[] | null,
    inDate: Date,
    outDate: Date,
    result: number,
    percent: number,
    amount: number,
    inAmount: number,
    outAmount: number,
    inPrice: number,
    outPrice: number,
    inSum: number,
    outSum: number,
    fee: number,
    exchangeList: IArchiveExchangeResponseItem[] | null,
}

export interface IArchiveResponse {
    id: string,
    date: Date,
    title: string,
    startDate: Date,
    endDate: Date,
    positionList: IArchiveResponseItem[],
}

interface IArchiveListResponseItem {
    id: string,
    date: Date,
    title: string,
    startDate: Date,
    endDate: Date,
}

export interface INoteItem {
    id: string,
    date: Date,
    title: string,
    comment: string,
    fileList: IFileInfoItem[] | null,
}

export interface ILibraryItem {
    id: string,
    title: string,
    author: string,
    isRead: boolean,
}

export interface IGoalItem {
    id: string,
    startDate: Date,
    title: string,
    text: string,
    comment: string,
    commentTitle: string,
    endDate: Date,
    fileList: IFileInfoItem[] | null,
}

export interface IWatchItem {
    id: string,
    date: Date,
    tiker: string,
    commentTitle: string,
    comment: string,
    fileList: IFileInfoItem[] | null,
}

export interface IFileItem {
    id: string,
    name: string,
    date: Date,
}

export const mainData: IMainItem = {
    goal: 'К Марту 2024 купить дом у воды. Площадь не менее 260кв. 2 этажа, в холле “второй свет”',
    image: mainImage,
    billList: [
        {
            title: 'Основной',
            id: `${UUID}-BillItem-1`,
        },
        {
            title: 'ИИС',
            id: `${UUID}-BillItem-2`,
        },
        {
            title: 'LI Auto',
            id: `${UUID}-BillItem-3`,
        },
        {
            title: 'Резервный',
            id: `${UUID}-BillItem-4`,
        },
        {
            title: 'EUR',
            id: `${UUID}-BillItem-5`,
        },
    ],
}

export const billData: Array<IPositionItem> = [
    {
        id: `${UUID}-BillItem-1`,
        date: new Date('11.11.2021'),
        ticker: 'FB',
        currency: '$',
        isShort: false,
        leverage: 0,
        comment: 'Рано вышел',
        commentTitle: 'Рано вышел',
        inDate: new Date('11.11.2021'),
        outDate: new Date('11.11.2021'),
        result: 100,
        percent: 10,
        amount: 100,
        inAmount: 50,
        outAmount: 30,
        inPrice: 100,
        outPrice: 110,
        inSum: 1000,
        outSum: 1100,
        fee: 0,
        fileInfoList: null,
        exchangeList: [
            {
                id: `${UUID}-BillItem-Exchange-1`,
                amount: 10,
                inPrice: 100,
                inDate: new Date(),
                outPrice: null,
                outDate: null,
                inSum: 1000,
                outSum: null,
            },
            {
                id: `${UUID}-BillItem-Exchange-2`,
                amount: 10,
                inPrice: null,
                inDate: null,
                outPrice: 10,
                outDate: new Date(),
                inSum: null,
                outSum: 100,
            },
        ],
    },
    {
        id: `${UUID}-BillItem-2`,
        date: new Date('11.11.2021'),
        ticker: 'FB',
        currency: '$',
        isShort: true,
        leverage: 0,
        comment: 'Рано вышел',
        commentTitle: 'Рано вышел',
        inDate: new Date('11.11.2021'),
        outDate: new Date('11.11.2021'),
        result: 100,
        percent: 10,
        amount: 100,
        inAmount: 50,
        outAmount: 30,
        inPrice: 100,
        outPrice: 110,
        inSum: 1000,
        outSum: 1100,
        fee: 0,
        fileInfoList: [
            {
                id: '1',
                name: 'File',
            },
            {
                id: '2',
                name: 'File',
            },
        ],
        exchangeList: [
            {
                id: `${UUID}-BillItem-Exchange-1`,
                amount: 10,
                inPrice: 100,
                inDate: new Date(),
                outPrice: null,
                outDate: null,
                inSum: 1000,
                outSum: null,
            },
        ],
    },
    {
        id: `${UUID}-BillItem-3`,
        date: new Date('11.11.2021'),
        ticker: 'FB',
        currency: '$',
        isShort: false,
        leverage: 0,
        comment: 'Рано вышел',
        commentTitle: 'Рано вышел',
        inDate: new Date('11.11.2021'),
        outDate: new Date('11.11.2021'),
        result: 100,
        percent: 10,
        amount: 100,
        inAmount: 50,
        outAmount: 30,
        inPrice: 100,
        outPrice: 110,
        inSum: 1000,
        outSum: 1100,
        fee: 0,
        fileInfoList: [
            {
                id: '1',
                name: 'File',
            },
        ],
        exchangeList: null,
    },
]

export const exchangeData: IExchangeItem = {
    id: `${UUID}-BillItem-Exchange-1`,
    amount: 10,
    inPrice: 100,
    inDate: new Date(),
    outPrice: null,
    outDate: null,
    inSum: 1000,
    outSum: null,
}

export const noteData: Array<INoteItem> = [
    {
        id: `${UUID}-NoteItem-1`,
        date: new Date('11.02.2021'),
        title: 'Что такое трежерис',
        comment: 'Comment comment comment',
        fileList: null,
    },
    {
        id: `${UUID}-NoteItem-2`,
        date: new Date('11.10.2021'),
        title: 'Облигации',
        comment: 'Comment comment comment',
        fileList: null,
    },
    {
        id: `${UUID}-NoteItem-3`,
        date: new Date('11.12.2021'),
        title: 'Фьючерсы',
        comment: 'Comment comment comment',
        fileList: null,
    },
    {
        id: `${UUID}-NoteItem-4`,
        date: new Date('11.15.2021'),
        title: 'Цитаты',
        comment: 'Comment comment comment',
        fileList: null,
    },
    {
        id: `${UUID}-NoteItem-5`,
        date: new Date('11.02.2021'),
        title: 'Что такое трежерис',
        comment: 'Comment comment comment',
        fileList: null,
    },
    {
        id: `${UUID}-NoteItem-6`,
        date: new Date('11.10.2021'),
        title: 'Облигации',
        comment: 'Comment comment comment',
        fileList: null,
    },
    {
        id: `${UUID}-NoteItem-7`,
        date: new Date('11.12.2021'),
        title: 'Фьючерсы',
        comment: 'Comment comment comment',
        fileList: null,
    },
    {
        id: `${UUID}-NoteItem-8`,
        date: new Date('11.15.2021'),
        title: 'Цитаты',
        comment: 'Comment comment comment',
        fileList: null,
    },
    {
        id: `${UUID}-NoteItem-9`,
        date: new Date('11.02.2021'),
        title: 'Что такое трежерис',
        comment: 'Comment comment comment',
        fileList: null,
    },
    {
        id: `${UUID}-NoteItem-10`,
        date: new Date('11.10.2021'),
        title: 'Облигации',
        comment: 'Comment comment comment',
        fileList: null,
    },
]

export const libraryData: Array<ILibraryItem> = [
    {
        id: `${UUID}-LibraryItem-1`,
        title: 'Воспоминания биржевого спекулянта',
        author: 'Эдвин Лефевр',
        isRead: true,
    },
    {
        id: `${UUID}-LibraryItem-2`,
        title: 'Входы и выходы',
        author: 'Александр Элдер',
        isRead: false,
    },
    {
        id: `${UUID}-LibraryItem-3`,
        title: 'Психология трейдинга',
        author: 'Бретт Стинбарджер',
        isRead: true,
    },
    {
        id: `${UUID}-LibraryItem-4`,
        title: 'Трейдинг по Фибоначчи',
        author: 'Роберт Фишер',
        isRead: false,
    },
    {
        id: `${UUID}-LibraryItem-5`,
        title: 'ValueWeb',
        author: 'Крис Скиннер',
        isRead: false,
    },
    {
        id: `${UUID}-LibraryItem-6`,
        title: 'Зеркальная Галерея',
        author: 'Барри Эйхенгрир',
        isRead: false,
    },

    {
        id: `${UUID}-LibraryItem-1`,
        title: 'Воспоминания биржевого спекулянта',
        author: 'Эдвин Лефевр',
        isRead: true,
    },
    {
        id: `${UUID}-LibraryItem-2`,
        title: 'Входы и выходы',
        author: 'Александр Элдер',
        isRead: false,
    },
    {
        id: `${UUID}-LibraryItem-3`,
        title: 'Психология трейдинга',
        author: 'Бретт Стинбарджер',
        isRead: true,
    },
    {
        id: `${UUID}-LibraryItem-4`,
        title: 'Трейдинг по Фибоначчи',
        author: 'Роберт Фишер',
        isRead: false,
    },
    {
        id: `${UUID}-LibraryItem-5`,
        title: 'ValueWeb',
        author: 'Крис Скиннер',
        isRead: false,
    },
    {
        id: `${UUID}-LibraryItem-6`,
        title: 'Зеркальная Галерея',
        author: 'Барри Эйхенгрир',
        isRead: false,
    },
]

export const goalData: Array<IGoalItem> = [
    {
        id: `${UUID}-GoalItem-1`,
        startDate: new Date('01.11.2021'),
        title: '+30% на Основной счёт',
        text: 'Следить за ключевой ставкой и продолжением роста инфляции, т.к на рынке много факторов в пользу коррекции',
        endDate: new Date('01.11.2022'),
        commentTitle: 'Выведу прибыль и куплю тур на Мальдивы на Новый Год',
        comment: '',
        fileList: null
    },
    {
        id: `${UUID}-GoalItem-2`,
        startDate: new Date('01.11.2021'),
        title: 'Научиться разбираться в теханализе',
        text: 'Уверенно работать с графиками, видеть основные паттерны. Уровни поддержки и сопротивления\nYoutube - Элдер, Биржевик, Герчик, Олейник. Online вебинары.\nКнига Элдера - “Входы и Выходы”',
        endDate: new Date('01.11.2022'),
        commentTitle: '',
        comment: '',
        fileList: null
    },

    {
        id: `${UUID}-GoalItem-3`,
        startDate: new Date('01.11.2021'),
        title: '+30% на Основной счёт',
        text: 'Следить за ключевой ставкой и продолжением роста инфляции, т.к на рынке много факторов в пользу коррекции',
        endDate: new Date('01.11.2022'),
        commentTitle: 'Выведу прибыль и куплю тур на Мальдивы на Новый Год',
        comment: '',
        fileList: null
    },
    {
        id: `${UUID}-GoalItem-4`,
        startDate: new Date('01.11.2021'),
        title: 'Научиться разбираться в теханализе',
        text: 'Уверенно работать с графиками, видеть основные паттерны. Уровни поддержки и сопротивления\nYoutube - Элдер, Биржевик, Герчик, Олейник. Online вебинары.\nКнига Элдера - “Входы и Выходы”',
        endDate: new Date('01.11.2022'),
        commentTitle: '',
        comment: '',
        fileList: null
    },

    {
        id: `${UUID}-GoalItem-5`,
        startDate: new Date('01.11.2021'),
        title: '+30% на Основной счёт',
        text: 'Следить за ключевой ставкой и продолжением роста инфляции, т.к на рынке много факторов в пользу коррекции',
        endDate: new Date('01.11.2022'),
        commentTitle: 'Выведу прибыль и куплю тур на Мальдивы на Новый Год',
        comment: '',
        fileList: null
    },
    {
        id: `${UUID}-GoalItem-6`,
        startDate: new Date('01.11.2021'),
        title: 'Научиться разбираться в теханализе',
        text: 'Уверенно работать с графиками, видеть основные паттерны. Уровни поддержки и сопротивления\nYoutube - Элдер, Биржевик, Герчик, Олейник. Online вебинары.\nКнига Элдера - “Входы и Выходы”',
        endDate: new Date('01.11.2022'),
        commentTitle: '',
        comment: '',
        fileList: null
    },

    {
        id: `${UUID}-GoalItem-7`,
        startDate: new Date('01.11.2021'),
        title: '+30% на Основной счёт',
        text: 'Следить за ключевой ставкой и продолжением роста инфляции, т.к на рынке много факторов в пользу коррекции',
        endDate: new Date('01.11.2022'),
        commentTitle: 'Выведу прибыль и куплю тур на Мальдивы на Новый Год',
        comment: '',
        fileList: null
    },
    {
        id: `${UUID}-GoalItem-8`,
        startDate: new Date('01.11.2021'),
        title: 'Научиться разбираться в теханализе',
        text: 'Уверенно работать с графиками, видеть основные паттерны. Уровни поддержки и сопротивления\nYoutube - Элдер, Биржевик, Герчик, Олейник. Online вебинары.\nКнига Элдера - “Входы и Выходы”',
        endDate: new Date('01.11.2022'),
        commentTitle: '',
        comment: '',
        fileList: null
    },

    {
        id: `${UUID}-GoalItem-9`,
        startDate: new Date('01.11.2021'),
        title: '+30% на Основной счёт',
        text: 'Следить за ключевой ставкой и продолжением роста инфляции, т.к на рынке много факторов в пользу коррекции',
        endDate: new Date('01.11.2022'),
        commentTitle: 'Выведу прибыль и куплю тур на Мальдивы на Новый Год',
        comment: '',
        fileList: null
    },
    {
        id: `${UUID}-GoalItem-10`,
        startDate: new Date('01.11.2021'),
        title: 'Научиться разбираться в теханализе',
        text: 'Уверенно работать с графиками, видеть основные паттерны. Уровни поддержки и сопротивления\nYoutube - Элдер, Биржевик, Герчик, Олейник. Online вебинары.\nКнига Элдера - “Входы и Выходы”',
        endDate: new Date('01.11.2022'),
        commentTitle: '',
        comment: '',
        fileList: null
    },
]

export const watchData: Array<IWatchItem> = [
    {
        id: `${UUID}-WatchItem-1`,
        date: new Date('01.11.2021'),
        tiker: 'SBER',
        commentTitle: 'Некий заголовок',
        comment: 'Роль нефинансовых сервисов "Сбера" будет возрастать Аналитики "ФИНАМа" после Дня инвестора банка сохраняют целевую цену обыкновенных акций финансовой компании на горизонте 12 месяцев на уровне 435,1 рубля, привилегированных - на отметке 391,6 рубля. Рекомендация по обоим типам акций "Покупать"',
        fileList: [
            {
                id: `${UUID}-WatchItem-1-1`,
                name: 'FileWatchFirst'
            },
            {
                id: `${UUID}-WatchItem-1-2`,
                name: 'FileWatchSecond'
            },
            {
                id: `${UUID}-WatchItem-1-3`,
                name: 'FileWatchThird'
            },
        ],
    },

    {
        id: `${UUID}-WatchItem-2`,
        date: new Date('01.11.2021'),
        tiker: 'SBER',
        commentTitle: 'Некий заголовок',
        comment: 'Роль нефинансовых сервисов "Сбера" будет возрастать Аналитики "ФИНАМа" после Дня инвестора банка сохраняют целевую цену обыкновенных акций финансовой компании на горизонте 12 месяцев на уровне 435,1 рубля, привилегированных - на отметке 391,6 рубля. Рекомендация по обоим типам акций "Покупать"',
        fileList: [
            {
                id: `${UUID}-WatchItem-2-1`,
                name: 'FileWatchFourth'
            },
            {
                id: `${UUID}-WatchItem-2-2`,
                name: 'FileWatchFifth'
            },
        ],
    },
]

export const fileItemData: IFileItem = {
    id: `${UUID}-FileItem-1`,
    name: 'Test_File_Item',
    date: new Date(),
}

export const billListItem: IMainBillItem[] = [
    {
        title: 'Основной',
        id: `${UUID}-BillItem-1`,
    },
    {
        title: 'ИИС',
        id: `${UUID}-BillItem-2`,
    },
    {
        title: 'LI Auto',
        id: `${UUID}-BillItem-3`,
    },
    {
        title: 'Резервный',
        id: `${UUID}-BillItem-4`,
    },
    {
        title: 'EUR',
        id: `${UUID}-BillItem-5`,
    },
]

export const archiveItem: IArchiveResponse = {
    id: `${UUID}-ArchiveItem-4`,
    date: new Date(),
    title: 'Some archive',
    startDate: new Date(),
    endDate: new Date(),
    positionList: [
        {
            id: `${UUID}-BillItem-1`,
            date: new Date('11.11.2021'),
            ticker: 'FB',
            currency: '$',
            isShort: false,
            leverage: 0,
            comment: 'Рано вышел',
            commentTitle: 'Рано вышел',
            inDate: new Date('11.11.2021'),
            outDate: new Date('11.11.2021'),
            result: 100,
            percent: 10,
            amount: 100,
            inAmount: 50,
            outAmount: 30,
            inPrice: 100,
            outPrice: 110,
            inSum: 1000,
            outSum: 1100,
            fee: 0,
            fileInfoList: null,
            exchangeList: [
                {
                    id: `${UUID}-BillItem-Exchange-1`,
                    amount: 10,
                    inPrice: 100,
                    inDate: new Date(),
                    outPrice: null,
                    outDate: null,
                    inSum: 1000,
                    outSum: null,
                },
                {
                    id: `${UUID}-BillItem-Exchange-2`,
                    amount: 10,
                    inPrice: null,
                    inDate: null,
                    outPrice: 10,
                    outDate: new Date(),
                    inSum: null,
                    outSum: 100,
                },
            ],
        },
        {
            id: `${UUID}-BillItem-2`,
            date: new Date('11.11.2021'),
            ticker: 'FB',
            currency: '$',
            isShort: true,
            leverage: 0,
            comment: 'Рано вышел',
            commentTitle: 'Рано вышел',
            inDate: new Date('11.11.2021'),
            outDate: new Date('11.11.2021'),
            result: 100,
            percent: 10,
            amount: 100,
            inAmount: 50,
            outAmount: 30,
            inPrice: 100,
            outPrice: 110,
            inSum: 1000,
            outSum: 1100,
            fee: 0,
            fileInfoList: [
                {
                    id: '1',
                    name: 'File',
                },
                {
                    id: '2',
                    name: 'File',
                },
            ],
            exchangeList: [
                {
                    id: `${UUID}-BillItem-Exchange-1`,
                    amount: 10,
                    inPrice: 100,
                    inDate: new Date(),
                    outPrice: null,
                    outDate: null,
                    inSum: 1000,
                    outSum: null,
                },
            ],
        },
        {
            id: `${UUID}-BillItem-3`,
            date: new Date('11.11.2021'),
            ticker: 'FB',
            currency: '$',
            isShort: false,
            leverage: 0,
            comment: 'Рано вышел',
            commentTitle: 'Рано вышел',
            inDate: new Date('11.11.2021'),
            outDate: new Date('11.11.2021'),
            result: 100,
            percent: 10,
            amount: 100,
            inAmount: 50,
            outAmount: 30,
            inPrice: 100,
            outPrice: 110,
            inSum: 1000,
            outSum: 1100,
            fee: 0,
            fileInfoList: [
                {
                    id: '1',
                    name: 'File',
                },
            ],
            exchangeList: null,
        },
    ],
}

export const archiveList: IArchiveListResponseItem[] = [
    {
        id: `${UUID}-Archive-1`,
        date: new Date(),
        title: 'Some title 1',
        startDate: new Date(),
        endDate: new Date(),
    },
    {
        id: `${UUID}-Archive-2`,
        date: new Date(),
        title: 'Some title 1',
        startDate: new Date(),
        endDate: new Date(),
    },
    {
        id: `${UUID}-Archive-3`,
        date: new Date(),
        title: 'Some title 1',
        startDate: new Date(),
        endDate: new Date(),
    },
    {
        id: `${UUID}-Archive-4`,
        date: new Date(),
        title: 'Some title 1',
        startDate: new Date(),
        endDate: new Date(),
    },
    {
        id: `${UUID}-Archive-5`,
        date: new Date(),
        title: 'Some title 1',
        startDate: new Date(),
        endDate: new Date(),
    },
    {
        id: `${UUID}-Archive-6`,
        date: new Date(),
        title: 'Some title 1',
        startDate: new Date(),
        endDate: new Date(),
    },
    {
        id: `${UUID}-Archive-7`,
        date: new Date(),
        title: 'Some title 1',
        startDate: new Date(),
        endDate: new Date(),
    },
]
