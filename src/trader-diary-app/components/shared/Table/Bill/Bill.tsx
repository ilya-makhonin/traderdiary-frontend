import React from 'react'

import {
    Loader,
    Text,
} from 'trader-diary-app'

import {
    BillRow,
    EmptyBillRow,
} from './BillRow'

import {
    BillProps,
    BillDataItem,
} from '../type'

import { BillStyles } from './BillStyles'

const renderLoader = (props: BillProps) => {
    return (
        <Loader
            type={'Default'}
            colorType={'Dark'}
            backgroundColor={'Nevada'}
            isAbsolute={true}
            isVisible={props.isDataLoading}
        />
    )
}

const renderHeader = (props: BillProps): React.ReactElement => {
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
                    Дата покупки
                </Text>
            </div>
            <div className={classes.headerSmallCell}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                    align={'Left'}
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
                    align={'Left'}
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
                    align={'Left'}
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
                    align={'Left'}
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
                    align={'Left'}
                >
                    Расходы
                </Text>
            </div>
            <div className={classes.headerSmallCell}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'White'}
                    align={'Left'}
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
                    align={'Left'}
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
                    align={'Left'}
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
                    align={'Left'}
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
                    align={'Left'}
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
                    align={'Left'}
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
                    align={'Left'}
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
            { renderLoader(props) }
            { renderHeader(props) }
            <div
                className={classes.bodyContainer}
                onScroll={(event: React.UIEvent<HTMLDivElement, UIEvent>) => {
                    const scrollTop = event.currentTarget.scrollTop
                    const scrollHeight = event.currentTarget.scrollHeight
                    const elementHeight = event.currentTarget.getBoundingClientRect().height

                    if (Math.floor(scrollHeight - elementHeight) === Math.floor(scrollTop)) {
                        if (!props.isDataLoading) {
                            props.getNewData()
                        }
                    }

                }}
            >
                <EmptyBillRow
                    centFix={props.centFix}
                    onChange={props.onNewRowChange}
                />
                {
                    props.dataList.map((value: BillDataItem, index: number) => {
                        return (
                            <BillRow
                                id={value.id}
                                isColor={index % 2 !== 0}
                                date={value.date}
                                ticker={value.ticker}
                                currency={value.currency}
                                isShort={value.isShort}
                                leverage={value.leverage}
                                comment={value.comment}
                                commentTitle={value.commentTitle}
                                inDate={value.inDate}
                                outDate={value.outDate}
                                result={value.result}
                                percent={value.percent}
                                amount={value.amount}
                                inAmount={value.inAmount}
                                outAmount={value.outAmount}
                                inPrice={value.inPrice}
                                outPrice={value.outPrice}
                                inSum={value.inSum}
                                outSum={value.outSum}
                                fee={value.fee}
                                fileList={value.fileInfoList}
                                exchangeList={value.exchangeList}
                                centFix={props.centFix}
                                onChange={props.onChange}
                                onModalExchange={props.onModalExchange}
                                onFileLoad={props.onFileLoad}
                                onGetFile={props.onGetFile}
                                onFileDelete={props.onFileDelete}
                                key={`${value.id}`}
                            />
                        )
                    })
                }
            </div>
        </div>
    )
}
