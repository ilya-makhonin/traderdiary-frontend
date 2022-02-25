import React from 'react'
import moment from 'moment'

import {
    Checkbox,
    Datepicker,
    Text,
} from 'trader-diary-app'

import { Input } from '../Input/Input'

import { BillRowProps } from '../type'

import { BillRowStyles } from './BillStyles'
import { Enums } from 'trader-diary-enums'

interface IState {
    tiker: string,
    dateBuy: Date | null,
    countBuy: number,
    costBuy: number,
    currency: string,
    tax: string,
    dateSell: Date | null,
    countSell: number,
    costSell: number,
    isShort: boolean,
    comment: string,
}

export const BillRow: React.FunctionComponent<BillRowProps> = (props: BillRowProps) => {
    const classes = BillRowStyles({ isColor: props.isColor })
    const [state, setState] = React.useState<IState>({
        tiker: props.tiker,
        dateBuy: props.dateBuy,
        countBuy: props.countBuy,
        costBuy: props.costBuy,
        currency: props.currency,
        tax: props.tax,
        dateSell: props.dateSell,
        countSell: props.countSell,
        costSell: props.costSell,
        isShort: props.isShort,
        comment: props.comment,
    })

    const fullBuy: number = parseFloat((state.countBuy * state.costBuy).toFixed(2))
    const fullSell: number = parseFloat((state.countSell * state.costSell).toFixed(2))

    const result: string = state.countBuy !== state.countSell
        ? 'Сделка не завершена'
        : state.isShort
            ? (fullBuy - fullSell).toFixed(2)
            : (fullSell - fullBuy).toFixed(2)

    const resultPercent: string = state.countBuy !== state.countSell
        ? ''
        : state.isShort
            ? (fullBuy / (fullBuy - fullSell)).toFixed(2)
            : (fullSell / (fullSell - fullBuy)).toFixed(2)

    const resultColor: Enums.ColorType = /-/.test(result)
        ? 'Red'
        : (state.countBuy !== state.countSell)
            ? 'Black'
            : 'Green'

    return (
        <div className={classes.rowContainer}>
            <div className={classes.cellSmall}>
                <Datepicker
                    type={'Default'}
                    isEnabled={true}
                    selectedDate={state.dateBuy}
                    onChange={(newDate: Date | null) => setState({ ...state, dateBuy: newDate })}
                />
            </div>
            <div className={classes.cellSmall}>
                <Input
                    type={'Default'}
                    value={state.tiker}
                    placeholder={''}
                    onChange={(value: string) => setState({ ...state, tiker: value })}
                    onFocus={() => null}
                    onBlur={() => null}
                />
            </div>
            <div className={classes.cellSmall}>
                <Input
                    type={'Default'}
                    value={state.countBuy.toString()}
                    placeholder={''}
                    onChange={(value: string) => setState({ ...state, countBuy: parseFloat(value) })}
                    onFocus={() => null}
                    onBlur={() => null}
                />
            </div>
            <div className={classes.cellSmall}>
                <Input
                    type={'Default'}
                    value={state.costBuy.toString()}
                    placeholder={''}
                    onChange={(value: string) => setState({ ...state, costBuy: parseFloat(value) })}
                    onFocus={() => null}
                    onBlur={() => null}
                />
            </div>
            <div className={classes.cellSmall}>
                <Input
                    type={'Default'}
                    value={state.currency}
                    placeholder={''}
                    onChange={(value: string) => setState({ ...state, currency: value })}
                    onFocus={() => null}
                    onBlur={() => null}
                />
            </div>
            <div className={classes.cellSmall}>
                <Text
                    type={'Roboto'}
                    sizeType={'Caption'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'Black'}
                >
                    { fullBuy }
                </Text>
            </div>
            <div className={classes.cellSmall}>
                <Input
                    type={'Default'}
                    value={state.tax}
                    placeholder={''}
                    onChange={(value: string) => setState({ ...state, tax: value })}
                    onFocus={() => null}
                    onBlur={() => null}
                />
            </div>
            <div className={classes.cellSmall}>
                <Datepicker
                    type={'Default'}
                    isEnabled={true}
                    selectedDate={state.dateSell}
                    onChange={(newDate: Date | null) => setState({ ...state, dateSell: newDate })}
                />
            </div>
            <div className={classes.cellSmall}>
                <Input
                    type={'Default'}
                    value={state.countSell.toString()}
                    placeholder={''}
                    onChange={(value: string) => setState({ ...state, countSell: parseFloat(value) })}
                    onFocus={() => null}
                    onBlur={() => null}
                />
            </div>
            <div className={classes.cellSmall}>
                <Input
                    type={'Default'}
                    value={state.costSell.toString()}
                    placeholder={''}
                    onChange={(value: string) => setState({ ...state, costSell: parseFloat(value) })}
                    onFocus={() => null}
                    onBlur={() => null}
                />
            </div>
            <div className={classes.cellSmall}>
                <Text
                    type={'Roboto'}
                    sizeType={'Caption'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'Black'}
                >
                    { fullSell }
                </Text>
            </div>
            <div className={classes.cellSmall}>
                <Checkbox
                    type={'Default'}
                    isEnabled={true}
                    isSelected={state.isShort}
                    onTap={() => setState({ ...state, isShort: !state.isShort })}
                />
            </div>
            <div className={classes.cellSmall}>
                <Text
                    type={'Roboto'}
                    sizeType={'Caption'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={resultColor}
                >
                    { result }
                </Text>
            </div>
            <div className={classes.cellSmall}>
                <Text
                    type={'Roboto'}
                    sizeType={'Caption'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={resultColor}
                >
                    { resultPercent }
                </Text>
            </div>
            <div className={classes.cellBig}>
                <Input
                    type={'Default'}
                    value={state.comment}
                    placeholder={''}
                    onChange={(value: string) => setState({ ...state, comment: value })}
                    onFocus={() => null}
                    onBlur={() => null}
                />
            </div>
        </div>
    )
}
