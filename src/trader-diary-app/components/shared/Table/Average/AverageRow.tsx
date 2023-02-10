import React from 'react'

import { Text } from 'trader-diary-app'

import { InputDate } from '../Input/InputDate/InputDate'
import { InputNumber } from '../Input/InputNumber/InputNumber'

import {
    AverageRowProps,
    EmptyAverageRowProps,
} from '../type'

import { AverageRowStyles } from './AverageStyles'

interface IState {
    inAmount: number | null,
    outAmount: number | null,
    inPrice: string | null,
    inDate: Date | null,
    outPrice: string | null,
    outDate: Date | null,
    inSum: number | null,
    outSum: number | null,
}

const initialState: IState = {
    inAmount: null,
    outAmount: null,
    inPrice: null,
    inDate: null,
    outPrice: null,
    outDate: null,
    inSum: null,
    outSum: null,
}

export const EmptyAverageRow: React.FunctionComponent<EmptyAverageRowProps> = (props: EmptyAverageRowProps) => {
    const classes = AverageRowStyles({ isColor: true })
    const [state, setState] = React.useState<IState>({
        inAmount: null,
        outAmount: null,
        inPrice: null,
        inDate: null,
        outPrice: null,
        outDate: null,
        inSum: null,
        outSum: null,
    })

    return (
        <div className={classes.rowContainer}>
            <div className={classes.cellInDate}>
                <InputDate
                    type={'Default'}
                    isEnabled={true}
                    selectedDate={state.inDate}
                    onChange={(newDate: Date | null) => {
                        setState({
                            ...state,
                            inDate: newDate,
                            outAmount: null,
                            outPrice: null,
                            outDate: null,
                        })

                        if (state.inAmount && state.inPrice && newDate) {
                            props.onChange({
                                amount: state.inAmount,
                                inPrice: parseFloat(state.inPrice),
                                inDate: newDate,
                                outPrice: null,
                                outDate: null,
                            })

                            setState({ ...initialState })
                        }
                    }}
                />
            </div>
            <div className={classes.cellInCount}>
                <InputNumber
                    type={'Default'}
                    value={state.inAmount ? state.inAmount.toString() : ''}
                    placeholder={'Кол-во'}
                    onChange={(value: string) => {
                        setState({
                            ...state,
                            inAmount: parseInt(value, 10),
                            outAmount: null,
                            outPrice: null,
                            outDate: null,
                        })
                    }}
                    onFocus={() => null}
                    onBlur={(value: React.FocusEvent<HTMLInputElement>) => {
                        if (state.inAmount && state.inPrice && state.inDate) {
                            props.onChange({
                                amount: state.inAmount,
                                inPrice: parseFloat(state.inPrice),
                                inDate: state.inDate,
                                outPrice: null,
                                outDate: null,
                            })

                            setState({ ...initialState })
                        }
                    }}
                />
            </div>
            <div className={classes.cellInPrice}>
                <InputNumber
                    type={'Default'}
                    value={state.inPrice ? state.inPrice : ''}
                    placeholder={'Цена'}
                    onChange={(value: string) => setState({
                        ...state,
                        inPrice: value,
                        outAmount: null,
                        outPrice: null,
                        outDate: null,
                    })}
                    onFocus={() => null}
                    onBlur={(value: React.FocusEvent<HTMLInputElement>) => {
                        if (state.inAmount && state.inPrice && state.inDate) {
                            props.onChange({
                                amount: state.inAmount,
                                inPrice: parseFloat(state.inPrice),
                                inDate: state.inDate,
                                outPrice: null,
                                outDate: null,
                            })

                            setState({ ...initialState })
                        }
                    }}
                />
            </div>
            <div className={classes.cellInSum}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'PreWrap'}
                    weightType={'Regular'}
                    color={'RegentGray'}
                    align={'Center'}
                >
                    { 'Сумма' }
                </Text>
            </div>

            <div className={classes.cellOutDate}>
                <InputDate
                    type={'Default'}
                    isEnabled={true}
                    selectedDate={state.outDate}
                    onChange={(newDate: Date | null) => {
                        setState({
                            ...state,
                            outDate: newDate,
                            inAmount: null,
                            inPrice: null,
                            inDate: null,
                        })

                        if (state.outAmount && state.outPrice && newDate) {
                            props.onChange({
                                amount: state.outAmount,
                                outPrice: parseFloat(state.outPrice),
                                outDate: newDate,
                                inPrice: null,
                                inDate: null,
                            })

                            setState({ ...initialState })
                        }
                    }}
                />
            </div>
            <div className={classes.cellOutCount}>
                <InputNumber
                    type={'Default'}
                    value={state.outAmount ? state.outAmount.toString() : ''}
                    placeholder={'Кол-во'}
                    onChange={(value: string) => setState({
                        ...state,
                        outAmount: parseInt(value, 10),
                        inAmount: null,
                        inPrice: null,
                        inDate: null,
                    })}
                    onFocus={() => null}
                    onBlur={(value: React.FocusEvent<HTMLInputElement>) => {
                        if (state.outAmount && state.outPrice && state.outDate) {
                            props.onChange({
                                amount: state.outAmount,
                                outPrice: parseFloat(state.outPrice),
                                outDate: state.outDate,
                                inPrice: null,
                                inDate: null,
                            })

                            setState({ ...initialState })
                        }
                    }}
                />
            </div>
            <div className={classes.cellOutPrice}>
                <InputNumber
                    type={'Default'}
                    value={state.outPrice ? state.outPrice : ''}
                    placeholder={'Цена'}
                    onChange={(value: string) => setState({
                        ...state,
                        outPrice: value,
                        inAmount: null,
                        inPrice: null,
                        inDate: null,
                    })}
                    onFocus={() => null}
                    onBlur={(value: React.FocusEvent<HTMLInputElement>) => {
                        if (state.outAmount && state.outPrice && state.outDate) {
                            props.onChange({
                                amount: state.outAmount,
                                outPrice: parseFloat(state.outPrice),
                                outDate: state.outDate,
                                inPrice: null,
                                inDate: null,
                            })

                            setState({ ...initialState })
                        }
                    }}
                />
            </div>
            <div className={classes.cellOutSum}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'PreWrap'}
                    weightType={'Regular'}
                    color={'RegentGray'}
                    align={'Center'}
                >
                    { 'Сумма' }
                </Text>
            </div>
        </div>
    )
}

export const AverageRow: React.FunctionComponent<AverageRowProps> = (props: AverageRowProps) => {
    const classes = AverageRowStyles({ isColor: props.isColor })
    const [state, setState] = React.useState<IState>({
        inAmount: props.inSum !== null && props.inPrice !== null
            ? props.amount
            : null,
        outAmount: props.outSum !== null && props.outPrice !== null
            ? props.amount
            : null,
        inPrice: props.inPrice ? props.inPrice.toString() : null,
        inDate: props.inDate,
        inSum: props.inSum,
        outPrice: props.outPrice ? props.outPrice.toString() : null,
        outDate: props.outDate,
        outSum: props.outSum,
    })

    React.useEffect(() => {
        setState({
            ...state,
            inAmount: props.inSum !== null && props.inPrice !== null
            ? props.amount
            : null,
            outAmount: props.outSum !== null && props.outPrice !== null
                ? props.amount
                : null,
            inPrice: props.inPrice ? props.inPrice.toString() : null,
            inDate: props.inDate,
            inSum: props.inSum,
            outPrice: props.outPrice ? props.outPrice.toString() : null,
            outDate: props.outDate,
            outSum: props.outSum,
        })
    }, [
        props.amount,
        props.inPrice,
        props.inDate,
        props.inSum,
        props.outPrice,
        props.outDate,
        props.outSum,
    ])

    const fixedCentCount: number = props.centFix === 'Two'
        ? 2
        : props.centFix === 'One'
            ? 1
            : 0

    return (
        <div className={classes.rowContainer}>
            <div className={classes.cellInDate}>
                {
                    state.inDate
                        ? <InputDate
                            type={'Default'}
                            isEnabled={true}
                            selectedDate={state.inDate}
                            onChange={(newDate: Date | null) => {
                                setState({ ...state, inDate: newDate })

                                if (state.inAmount && newDate && state.inPrice && state.inSum) {
                                    props.onChange({
                                        id: props.id,
                                        amount: state.inAmount,
                                        inPrice: parseFloat(state.inPrice),
                                        inDate: newDate,
                                        outPrice: null,
                                        outDate: null,
                                        isNewRow: false,
                                    })
                                }
                            }}
                        />
                        : null
                }
            </div>
            <div className={classes.cellInCount}>
                <InputNumber
                    type={'Default'}
                    value={state.inAmount ? state.inAmount.toString() : ''}
                    placeholder={''}
                    onChange={(value: string) => setState({ ...state, inAmount: parseInt(value, 10) })}
                    onFocus={() => null}
                    onBlur={() => {
                        if (state.inAmount && state.inDate && state.inPrice && state.inSum) {
                            props.onChange({
                                id: props.id,
                                amount: state.inAmount,
                                inPrice: parseFloat(state.inPrice),
                                inDate: state.inDate,
                                outPrice: null,
                                outDate: null,
                                isNewRow: false,
                            })
                        }
                    }}
                />
            </div>
            <div className={classes.cellInPrice}>
                <InputNumber
                    type={'Default'}
                    value={state.inPrice ? state.inPrice : ''}
                    placeholder={''}
                    onChange={(value: string) => setState({ ...state, inPrice: value })}
                    onFocus={() => null}
                    onBlur={() => {
                        if (state.inAmount && state.inDate && state.inPrice && state.inSum) {
                            props.onChange({
                                id: props.id,
                                amount: state.inAmount,
                                inPrice: parseFloat(state.inPrice),
                                inDate: state.inDate,
                                outPrice: null,
                                outDate: null,
                                isNewRow: false,
                            })
                        }
                    }}
                />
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
                    { state.inSum ? state.inSum.toFixed(fixedCentCount) : '' }
                </Text>
            </div>

            <div className={classes.cellOutDate}>
                {
                    state.outDate
                        ? <InputDate
                            type={'Default'}
                            isEnabled={true}
                            selectedDate={state.outDate}
                            onChange={(newDate: Date | null) => {
                                setState({ ...state, outDate: newDate })

                                if (state.outAmount && newDate && state.outPrice && state.outSum) {
                                    props.onChange({
                                        id: props.id,
                                        amount: state.outAmount,
                                        outPrice: parseFloat(state.outPrice),
                                        outDate: newDate,
                                        inPrice: null,
                                        inDate: null,
                                        isNewRow: false,
                                    })
                                }
                            }}
                        />
                        : null
                }
            </div>
            <div className={classes.cellOutCount}>
                <InputNumber
                    type={'Default'}
                    value={state.outAmount ? state.outAmount.toString() : ''}
                    placeholder={''}
                    onChange={(value: string) => setState({ ...state, outAmount: parseInt(value, 10) })}
                    onFocus={() => null}
                    onBlur={() => {
                        if (state.outAmount && state.outDate && state.outPrice && state.outSum) {
                            props.onChange({
                                id: props.id,
                                amount: state.outAmount,
                                outPrice: parseFloat(state.outPrice),
                                outDate: state.outDate,
                                inPrice: null,
                                inDate: null,
                                isNewRow: false,
                            })
                        }
                    }}
                />
            </div>
            <div className={classes.cellOutPrice}>
                <InputNumber
                    type={'Default'}
                    value={state.outPrice ? state.outPrice : ''}
                    placeholder={''}
                    onChange={(value: string) => setState({ ...state, outPrice: value })}
                    onFocus={() => null}
                    onBlur={() => {
                        if (state.outAmount && state.outDate && state.outPrice && state.outSum) {
                            props.onChange({
                                id: props.id,
                                amount: state.outAmount,
                                outPrice: parseFloat(state.outPrice),
                                outDate: state.outDate,
                                inPrice: null,
                                inDate: null,
                                isNewRow: false,
                            })
                        }
                    }}
                />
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
                    { state.outSum ? state.outSum.toFixed(fixedCentCount) : '' }
                </Text>
            </div>
        </div>
    )
}
