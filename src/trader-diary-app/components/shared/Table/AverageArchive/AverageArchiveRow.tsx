import React from 'react'

import { Text } from 'trader-diary-app'

import { AverageArchiveRowProps } from '../type'

import { AverageRowStyles } from './AverageArchiveStyles'

import moment from 'moment'

export const AverageArchiveRow: React.FunctionComponent<AverageArchiveRowProps> = (props: AverageArchiveRowProps) => {
    const classes = AverageRowStyles({ isColor: props.isColor })

    return (
        <div className={classes.rowContainer}>
            <div className={classes.cellInDate}>
                {
                    props.inDate
                        ? moment(props.inDate).format('DD.MM.YYYY').toString()
                        : null
                }
            </div>
            <div className={classes.cellInCount}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'PreWrap'}
                    weightType={'Regular'}
                    color={'Black'}
                    align={'Center'}
                >
                    { props.inPrice ? props.amount : null }
                </Text>
            </div>
            <div className={classes.cellInPrice}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'PreWrap'}
                    weightType={'Regular'}
                    color={'Black'}
                    align={'Center'}
                >
                    { props.inPrice }
                </Text>
            </div>
            <div className={classes.cellInSum}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'PreWrap'}
                    weightType={'Regular'}
                    color={'Black'}
                    align={'Center'}
                >
                    { props.inSum }
                </Text>
            </div>

            <div className={classes.cellOutDate}>
                {
                    props.outDate
                        ? moment(props.outDate).format('DD.MM.YYYY').toString()
                        : null
                }
            </div>
            <div className={classes.cellOutCount}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'PreWrap'}
                    weightType={'Regular'}
                    color={'Black'}
                    align={'Center'}
                >
                    { props.outPrice ? props.amount : null }
                </Text>
            </div>
            <div className={classes.cellOutPrice}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'PreWrap'}
                    weightType={'Regular'}
                    color={'Black'}
                    align={'Center'}
                >
                    { props.outPrice }
                </Text>
            </div>
            <div className={classes.cellOutSum}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'PreWrap'}
                    weightType={'Regular'}
                    color={'Black'}
                    align={'Center'}
                >
                    { props.outSum }
                </Text>
            </div>
        </div>
    )
}
