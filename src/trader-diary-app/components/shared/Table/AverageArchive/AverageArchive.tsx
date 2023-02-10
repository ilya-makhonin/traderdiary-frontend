import React from 'react'

import {
    Loader,
    Text,
} from 'trader-diary-app'

import { AverageArchiveRow } from './AverageArchiveRow'

import {
    AverageArchiveProps,
    AverageArchiveDataItem,
} from '../type'

import { AverageStyles } from './AverageArchiveStyles'

const renderLoader = (props: AverageArchiveProps) => {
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

const renderHeader = (props: AverageArchiveProps): React.ReactElement => {
    const classes = AverageStyles()

    return (
        <div className={classes.headerContainer}>
            <div className={classes.headerInDate}>
                <Text
                    type={'Roboto'}
                    sizeType={'Title'}
                    whiteSpace={'Normal'}
                    weightType={'Bold'}
                    color={'White'}
                    align={'Center'}
                >
                    Дата покупки
                </Text>
            </div>
            <div className={classes.headerInCount}>
                <Text
                    type={'Roboto'}
                    sizeType={'Title'}
                    whiteSpace={'Normal'}
                    weightType={'Bold'}
                    color={'White'}
                    align={'Center'}
                >
                    Кол-во
                </Text>
            </div>
            <div className={classes.headerInPrice}>
                <Text
                    type={'Roboto'}
                    sizeType={'Title'}
                    whiteSpace={'Normal'}
                    weightType={'Bold'}
                    color={'White'}
                    align={'Center'}
                >
                    Цена покупки
                </Text>
            </div>
            <div className={classes.headerInSum}>
                <Text
                    type={'Roboto'}
                    sizeType={'Title'}
                    whiteSpace={'Normal'}
                    weightType={'Bold'}
                    color={'White'}
                    align={'Center'}
                >
                    Сумма покупки
                </Text>
            </div>

            <div className={classes.headerOutDate}>
                <Text
                    type={'Roboto'}
                    sizeType={'Title'}
                    whiteSpace={'Normal'}
                    weightType={'Bold'}
                    color={'White'}
                    align={'Center'}
                >
                    Дата продажи
                </Text>
            </div>
            <div className={classes.headerOutCount}>
                <Text
                    type={'Roboto'}
                    sizeType={'Title'}
                    whiteSpace={'Normal'}
                    weightType={'Bold'}
                    color={'White'}
                    align={'Center'}
                >
                    Кол-во
                </Text>
            </div>
            <div className={classes.headerOutPrice}>
                <Text
                    type={'Roboto'}
                    sizeType={'Title'}
                    whiteSpace={'Normal'}
                    weightType={'Bold'}
                    color={'White'}
                    align={'Center'}
                >
                    Цена продажи
                </Text>
            </div>
            <div className={classes.headerOutSum}>
                <Text
                    type={'Roboto'}
                    sizeType={'Title'}
                    whiteSpace={'Normal'}
                    weightType={'Bold'}
                    color={'White'}
                    align={'Center'}
                >
                    Сумма продажи
                </Text>
            </div>
        </div>
    )
}

export const AverageArchive: React.FunctionComponent<AverageArchiveProps> = (props: AverageArchiveProps): React.ReactElement<AverageArchiveProps> => {
    const classes = AverageStyles()

    return (
        <div className={classes.container}>
            { renderLoader(props) }
            { renderHeader(props) }
            <div className={classes.bodyContainer}>
                {
                    props.dataList.map((value: AverageArchiveDataItem, index: number) => {
                        return (
                            <AverageArchiveRow
                                id={value.id}
                                amount={value.amount}
                                inPrice={value.inPrice}
                                inDate={value.inDate}
                                outPrice={value.outPrice}
                                outDate={value.outDate}
                                inSum={value.inSum}
                                outSum={value.outSum}
                                isColor={index % 2 !== 0}
                                key={`${value.id}`}
                            />
                        )
                    })
                }
            </div>
        </div>
    )
}
