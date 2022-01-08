import React from 'react'

import { Models } from 'trader-diary-models'

import Main from '../containers/ContainerMain/ViewMain'

// App Path - START
const pathMain = '/'
const pathContanct = 'contact'
const pathArchive = 'archive'
const pathFaq = 'faq'
const pathSettings = 'settings'
const pathBill = 'bill/:billid'
const pathNote = 'note'
const pathGoal = 'goal'
const pathLibrary = 'library'
const pathWatchList = 'watch'
const pathStatistic = 'statistic'
// App Path - END

// App Link - START
export const linkMain: Models.ILinkItem = {
    title: 'Главная',
    path: pathMain,
}

export const linkContact: Models.ILinkItem = {
    title: 'Обратная связь',
    path: pathContanct,
}

export const linkArchive: Models.ILinkItem = {
    title: 'Архив сделок',
    path: pathArchive,
}

export const linkFaq: Models.ILinkItem = {
    title: 'Руководство пользователя',
    path: pathFaq,
}

export const linkSettings: Models.ILinkItem = {
    title: 'Настройки',
    path: pathSettings,
}

export const linkBill = (title: string): Models.ILinkItem => ({
    title: title,
    path: pathBill,
})

export const pageLinkList: Models.ILinkItem[] = [
    {
        title: 'Общие заметки',
        path: pathNote,
    },
    {
        title: 'Цели',
        path: pathGoal,
    },
    {
        title: 'Библиотека',
        path: pathLibrary,
    },
    {
        title: 'Наблюдения',
        path: pathWatchList,
    },
    {
        title: 'Статистика',
        path: pathStatistic,
    },
]

export const mainPageLinkList: Models.ILinkItem[] = [
    ...pageLinkList,
    linkSettings,
]

export const headerPageLinkList: Models.ILinkItem[] = [
    linkMain,
    ...pageLinkList,
]

export const allLinkList = (billTitleList: string[]): Models.ILinkItem[] => [
    linkMain,
    linkContact,
    linkArchive,
    linkFaq,
    linkSettings,
    ...billTitleList.map((item: string): Models.ILinkItem => linkBill(item)),
    ...pageLinkList,
]
// App Link - END

// App Route - START
export const routeMain: Models.IRouteItem = {
    path: pathMain,
    Component: <Main containerName={'ContainerMain'} />
}

export const routeContact: Models.IRouteItem = {
    path: pathContanct,
    Component: <div></div>
}

export const routeArchive: Models.IRouteItem = {
    path: pathArchive,
    Component: <div></div>
}

export const routeFaq: Models.IRouteItem = {
    path: pathFaq,
    Component: <div></div>,
}

export const routeSettings: Models.IRouteItem = {
    path: pathSettings,
    Component: <div></div>,
}

export const routeBill: Models.IRouteItem = {
    path: pathBill,
    Component: <div></div>,
}

// export const routeBill: Models.IRouteBillItem = {
//     path: 'bill/:billid',
//     getBillPage: () => <div></div>,
// }

export const pageRouteList: Models.IRouteItem[] = [
    {
        path: pathNote,
        Component: <div></div>,
    },
    {
        path: pathGoal,
        Component: <div></div>,
    },
    {
        path: pathLibrary,
        Component: <div></div>,
    },
    {
        path: pathWatchList,
        Component: <div></div>,
    },
    {
        path: pathStatistic,
        Component: <div></div>,
    },
]

export const mainPageRouteList: Models.IRouteItem[] = [
    ...pageRouteList,
    routeSettings,
]

export const headerPageRouteList: Models.IRouteItem[] = [
    routeMain,
    ...pageRouteList,
]

export const allRouteList: Models.IRouteItem[] = [
    routeMain,
    routeContact,
    routeArchive,
    routeFaq,
    routeSettings,
    routeBill,
    ...pageRouteList,
]
// App Route - END
