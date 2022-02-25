import React from 'react'

import { Text } from 'trader-diary-app'

import { BillRow } from './BillRow'

import { BillProps, BillDataItem } from '../type'

import { BillStyles } from './BillStyles'

const renderHeader = (): React.ReactElement => {
    const classes = BillStyles()

    return (
        <div className={classes.headerContainer}>
            <div className={classes.headerSmallCell}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                >
                    Дата постановки
                </Text>
            </div>
            <div className={classes.headerSmallCell}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                    align={'Center'}
                >
                    Тикер
                </Text>
            </div>
            <div className={classes.headerSmallCell}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                    align={'Center'}
                >
                    Кол-во
                </Text>
            </div>
            <div className={classes.headerSmallCell}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                    align={'Center'}
                >
                    Цена покупки
                </Text>
            </div>
            <div className={classes.headerSmallCell}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                    align={'Center'}
                >
                    Валюта
                </Text>
            </div>
            <div className={classes.headerSmallCell}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                >
                    Сумма покупки
                </Text>
            </div>
            <div className={classes.headerSmallCell}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                    align={'Center'}
                >
                    Плечо/налог
                </Text>
            </div>
            <div className={classes.headerSmallCell}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                    align={'Center'}
                >
                    Дата продажи
                </Text>
            </div>
            <div className={classes.headerSmallCell}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                    align={'Center'}
                >
                    Кол-во
                </Text>
            </div>
            <div className={classes.headerSmallCell}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                    align={'Center'}
                >
                    Цена продажи
                </Text>
            </div>
            <div className={classes.headerSmallCell}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                >
                    Сумма продажи
                </Text>
            </div>
            <div className={classes.headerSmallCell}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                    align={'Center'}
                >
                    Шорт
                </Text>
            </div>
            <div className={classes.headerSmallCell}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                    align={'Center'}
                >
                    Результат
                </Text>
            </div>
            <div className={classes.headerSmallCell}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                    align={'Center'}
                >
                    %
                </Text>
            </div>
            <div className={classes.headerBigCell}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                    align={'Center'}
                >
                    Комментарии
                </Text>
            </div>
        </div>
    )
}

export const Bill: React.FunctionComponent<BillProps> = (props: BillProps): React.ReactElement<BillProps> => {
    const classes = BillStyles()

    return (
        <div className={classes.container}>
            { renderHeader() }
            {
                props.dataList.map((value: BillDataItem, index: number) => {
                    return (
                        <BillRow
                            tiker={value.tiker}
                            dateBuy={value.dateBuy}
                            countBuy={value.countBuy}
                            costBuy={value.costBuy}
                            currency={value.currency}
                            tax={value.tax}
                            dateSell={value.dateSell}
                            countSell={value.countSell}
                            costSell={value.costSell}
                            isShort={value.isShort}
                            comment={value.comment}
                            isColor={index % 2 !== 0}
                            key={`${value.id}`}
                        />
                    )
                })
            }
        </div>
    )
}
