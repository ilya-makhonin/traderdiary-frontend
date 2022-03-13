import React from 'react'

import {
    ContainerSettings,
    ContainerMain,
    ContainerBillArchive,
    ContainerPage,
} from 'trader-diary-app'
import { Models } from 'trader-diary-models'

// App Path - START
const pathMain = '/'
const pathContanct = '/contact'
const pathArchive = '/archive'
const pathBillArchive = '/archive/:billid'
const pathFaq = '/faq'
const pathSettings = '/settings'
const pathBill = '/bill/:billid'
const pathNote = '/note'
const pathGoal = '/goal'
const pathLibrary = '/library'
const pathWatchList = '/watch'
const pathStatistic = '/statistic'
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

export const linkBillArchive = (title: string): Models.ILinkItem => ({
    title: title,
    path: pathBillArchive,
})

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
    getComponent: () => <ContainerMain containerName={'ContainerMain'} />
}

export const routeContact: Models.IRouteItem = {
    path: pathContanct,
    getComponent: () => <div></div>
}

export const routeArchive: Models.IRouteItem = {
    path: pathArchive,
    getComponent: () => <ContainerBillArchive containerName={'ContainerBillArchive'} />
}

export const routeBillArchive: Models.IRouteItem = {
    path: pathBillArchive,
    getComponent: () => <ContainerBillArchive containerName={'ContainerBillArchive'} />
}

export const routeFaq: Models.IRouteItem = {
    path: pathFaq,
    getComponent: () => <div></div>,
}

export const routeSettings: Models.IRouteItem = {
    path: pathSettings,
    getComponent: () => <ContainerSettings containerName={'ContainerSettings'} />,
}

export const routeBill: Models.IRouteItem = {
    path: pathBill,
    getComponent: () => <ContainerPage type={'Bill'} />,
}

export const pageRouteList: Models.IRouteItem[] = [
    {
        path: pathNote,
        getComponent: () => <ContainerPage type={'Note'} />,
    },
    {
        path: pathGoal,
        getComponent: () => <ContainerPage type={'Goal'} />,
    },
    {
        path: pathLibrary,
        getComponent: () => <ContainerPage type={'Library'} />,
    },
    {
        path: pathWatchList,
        getComponent: () => <ContainerPage type={'Watch'} />,
    },
    {
        path: pathStatistic,
        getComponent: () => <ContainerPage type={'Statistic'} />,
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
    routeFaq,
    routeSettings,
    routeBill,
    ...pageRouteList,
]
// App Route - END
