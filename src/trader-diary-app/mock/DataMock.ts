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

export interface IBillItem {
    id: string,
    tiker: string,
    dateBuy: Date,
    countBuy: number,
    costBuy: number,
    currency: string,
    tax: string,
    dateSell: Date,
    countSell: number,
    costSell: number,
    isShort: boolean,
    comment: string,
}

export interface INoteItem {
    id: string,
    date: Date,
    note: string,
}

export interface ILibraryItem {
    id: string,
    title: string,
    author: string,
    isRead: boolean,
}

export interface IGoalItem {
    id: string,
    date: Date,
    goal: string,
    comment: string,
    finishDate: Date,
    other: string,
}

export interface IWatchItem {
    id: string,
    date: Date,
    tiker: string,
    comment: string,
    fileList: FileList | null,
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

export const billData: Array<IBillItem> = [
    {
        id: `${UUID}-BillItem-1`,
        tiker: 'FB',
        dateBuy: new Date('11.11.2021'),
        countBuy: 30,
        costBuy: 317.16,
        currency: '$',
        tax: '',
        dateSell: new Date('11.11.2021'),
        countSell: 10,
        costSell: 331,
        isShort: false,
        comment: 'Рано вышел',
    },
    {
        id: `${UUID}-BillItem-2`,
        tiker: 'FB',
        dateBuy: new Date('11.11.2021'),
        countBuy: 20,
        costBuy: 160.17,
        currency: '$',
        tax: '',
        dateSell: new Date('11.11.2021'),
        countSell: 20,
        costSell: 170,
        isShort: true,
        comment: 'Удачный шорт',
    },
    {
        id: `${UUID}-BillItem-3`,
        tiker: 'HOOD',
        dateBuy: new Date('11.11.2021'),
        countBuy: 50,
        costBuy: 34,
        currency: '$',
        tax: '',
        dateSell: new Date('11.11.2021'),
        countSell: 50,
        costSell: 32,
        isShort: false,
        comment: '',
    },
    {
        id: `${UUID}-BillItem-4`,
        tiker: 'COIN',
        dateBuy: new Date('11.11.2021'),
        countBuy: 20,
        costBuy: 320.15,
        currency: '$',
        tax: '',
        dateSell: new Date('11.11.2021'),
        countSell: 20,
        costSell: 340,
        isShort: false,
        comment: 'Выбило по стопу',
    },
]

export const archiveData = []

export const noteData: Array<INoteItem> = [
    {
        id: `${UUID}-NoteItem-1`,
        date: new Date('11.02.2021'),
        note: 'Что такое трежерис',
    },
    {
        id: `${UUID}-NoteItem-2`,
        date: new Date('11.10.2021'),
        note: 'Облигации',
    },
    {
        id: `${UUID}-NoteItem-3`,
        date: new Date('11.12.2021'),
        note: 'Фьючерсы',
    },
    {
        id: `${UUID}-NoteItem-4`,
        date: new Date('11.15.2021'),
        note: 'Цитаты',
    },
    {
        id: `${UUID}-NoteItem-5`,
        date: new Date('11.02.2021'),
        note: 'Что такое трежерис',
    },
    {
        id: `${UUID}-NoteItem-6`,
        date: new Date('11.10.2021'),
        note: 'Облигации',
    },
    {
        id: `${UUID}-NoteItem-7`,
        date: new Date('11.12.2021'),
        note: 'Фьючерсы',
    },
    {
        id: `${UUID}-NoteItem-8`,
        date: new Date('11.15.2021'),
        note: 'Цитаты',
    },
    {
        id: `${UUID}-NoteItem-9`,
        date: new Date('11.02.2021'),
        note: 'Что такое трежерис',
    },
    {
        id: `${UUID}-NoteItem-10`,
        date: new Date('11.10.2021'),
        note: 'Облигации',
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
]

export const goalData: Array<IGoalItem> = [
    {
        id: `${UUID}-GoalItem-1`,
        date: new Date('01.11.2021'),
        goal: '+30% на Основной счёт',
        comment: 'Следить за ключевой ставкой и продолжением роста инфляции, т.к на рынке много факторов в пользу коррекции',
        finishDate: new Date('01.11.2022'),
        other: 'Выведу прибыль и куплю тур на Мальдивы на Новый Год',
    },
    {
        id: `${UUID}-GoalItem-2`,
        date: new Date('01.11.2021'),
        goal: 'Научиться разбираться в теханализе',
        comment: 'Уверенно работать с графиками, видеть основные паттерны. Уровни поддержки и сопротивления\nYoutube - Элдер, Биржевик, Герчик, Олейник. Online вебинары.\nКнига Элдера - “Входы и Выходы”',
        finishDate: new Date('01.11.2022'),
        other: '',
    },

    {
        id: `${UUID}-GoalItem-3`,
        date: new Date('01.11.2021'),
        goal: '+30% на Основной счёт',
        comment: 'Следить за ключевой ставкой и продолжением роста инфляции, т.к на рынке много факторов в пользу коррекции',
        finishDate: new Date('01.11.2022'),
        other: 'Выведу прибыль и куплю тур на Мальдивы на Новый Год',
    },
    {
        id: `${UUID}-GoalItem-4`,
        date: new Date('01.11.2021'),
        goal: 'Научиться разбираться в теханализе',
        comment: 'Уверенно работать с графиками, видеть основные паттерны. Уровни поддержки и сопротивления\nYoutube - Элдер, Биржевик, Герчик, Олейник. Online вебинары.\nКнига Элдера - “Входы и Выходы”',
        finishDate: new Date('01.11.2022'),
        other: '',
    },

    {
        id: `${UUID}-GoalItem-5`,
        date: new Date('01.11.2021'),
        goal: '+30% на Основной счёт',
        comment: 'Следить за ключевой ставкой и продолжением роста инфляции, т.к на рынке много факторов в пользу коррекции',
        finishDate: new Date('01.11.2022'),
        other: 'Выведу прибыль и куплю тур на Мальдивы на Новый Год',
    },
    {
        id: `${UUID}-GoalItem-6`,
        date: new Date('01.11.2021'),
        goal: 'Научиться разбираться в теханализе',
        comment: 'Уверенно работать с графиками, видеть основные паттерны. Уровни поддержки и сопротивления\nYoutube - Элдер, Биржевик, Герчик, Олейник. Online вебинары.\nКнига Элдера - “Входы и Выходы”',
        finishDate: new Date('01.11.2022'),
        other: '',
    },

    {
        id: `${UUID}-GoalItem-7`,
        date: new Date('01.11.2021'),
        goal: '+30% на Основной счёт',
        comment: 'Следить за ключевой ставкой и продолжением роста инфляции, т.к на рынке много факторов в пользу коррекции',
        finishDate: new Date('01.11.2022'),
        other: 'Выведу прибыль и куплю тур на Мальдивы на Новый Год',
    },
    {
        id: `${UUID}-GoalItem-8`,
        date: new Date('01.11.2021'),
        goal: 'Научиться разбираться в теханализе',
        comment: 'Уверенно работать с графиками, видеть основные паттерны. Уровни поддержки и сопротивления\nYoutube - Элдер, Биржевик, Герчик, Олейник. Online вебинары.\nКнига Элдера - “Входы и Выходы”',
        finishDate: new Date('01.11.2022'),
        other: '',
    },

    {
        id: `${UUID}-GoalItem-9`,
        date: new Date('01.11.2021'),
        goal: '+30% на Основной счёт',
        comment: 'Следить за ключевой ставкой и продолжением роста инфляции, т.к на рынке много факторов в пользу коррекции',
        finishDate: new Date('01.11.2022'),
        other: 'Выведу прибыль и куплю тур на Мальдивы на Новый Год',
    },
    {
        id: `${UUID}-GoalItem-10`,
        date: new Date('01.11.2021'),
        goal: 'Научиться разбираться в теханализе',
        comment: 'Уверенно работать с графиками, видеть основные паттерны. Уровни поддержки и сопротивления\nYoutube - Элдер, Биржевик, Герчик, Олейник. Online вебинары.\nКнига Элдера - “Входы и Выходы”',
        finishDate: new Date('01.11.2022'),
        other: '',
    },
]

export const watchData: Array<IWatchItem> = [
    {
        id: `${UUID}-WatchItem-1`,
        date: new Date('01.11.2021'),
        tiker: 'SBER',
        comment: 'Роль нефинансовых сервисов "Сбера" будет возрастать Аналитики "ФИНАМа" после Дня инвестора банка сохраняют целевую цену обыкновенных акций финансовой компании на горизонте 12 месяцев на уровне 435,1 рубля, привилегированных - на отметке 391,6 рубля. Рекомендация по обоим типам акций "Покупать"',
        fileList: null,
    },
]
