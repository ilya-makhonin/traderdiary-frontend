import React from 'react'

import {
    Button,
    Checkbox,
    Icon,
    Modal,
    Text,
    TextEditor,
} from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import { InputDate } from '../Input/InputDate/InputDate'
import { InputString } from '../Input/InputString/InputString'
import { InputNumber } from '../Input/InputNumber/InputNumber'

import {
    BillRowProps,
    EmptyBillRowProps,
    FileItem,
    BillDataExchangeItem,
} from '../type'

import { BillRowStyles } from './BillStyles'

interface IState {
    date: Date | null,
    ticker: string,
    currency: string,
    isShort: boolean,
    leverage: string,
    comment: string,
    commentTitle: string,
    inDate: Date | null,
    outDate: Date | null,
    result: number,
    percent: number,
    inAmount: number,
    outAmount: number,
    inPrice: number,
    outPrice: number,
    inSum: number,
    outSum: number,
    fee: number,
    fileList: FileItem[] | null,
    exchangeList: BillDataExchangeItem[] | null,
    isOpenEditor: boolean,
}

interface INewRowState {
    date: Date | null,
    ticker: string,
    currency: string,
    isShort: boolean,
    leverage: string,
    comment: string,
    commentTitle: string,
    inDate: Date | null,
    outDate: Date | null,
    inAmount: number | null,
    outAmount: number | null,
    inPrice: string | null,
    outPrice: string | null,
    inSum: number | null,
    outSum: number | null,
    fee: number,
    fileList: File[] | null,
    isOpenEditor: boolean,
}

const emptyNewRowInitialState: INewRowState = {
    date: null,
    ticker: '',
    currency: '',
    isShort: false,
    leverage: '',
    comment: '',
    commentTitle: '',
    inDate: null,
    outDate: null,
    inAmount: 0,
    outAmount: 0,
    inPrice: '',
    outPrice: '',
    inSum: 0,
    outSum: 0,
    fee: 0,
    fileList: null,
    isOpenEditor: false
}

export const EmptyBillRow: React.FunctionComponent<EmptyBillRowProps> = (props: EmptyBillRowProps) => {
    const classes = BillRowStyles({ isColor: true })
    const [state, setState] = React.useState<INewRowState>({
        ...emptyNewRowInitialState,
    })

    React.useEffect(() => {
        if (state.inAmount && state.inPrice) {
            setState({
                ...state,
                inSum: state.inAmount * parseFloat(state.inPrice),
            })
        }

        if (state.outAmount && state.outPrice) {
            setState({
                ...state,
                outSum: state.outAmount * parseFloat(state.outPrice),
            })
        }
    }, [
        state.inAmount,
        state.outAmount,
        state.inPrice,
        state.outPrice,
    ])

    const fixedCentCount: number = props.centFix === 'Two'
        ? 2
        : props.centFix === 'One'
            ? 1
            : 0

    return (
        <div className={classes.rowContainer}>
            <div className={classes.cellSmall}>
                <InputDate
                    type={'Default'}
                    isEnabled={true}
                    selectedDate={state.inDate}
                    onChange={(newDate: Date | null) => {
                        setState({
                            ...state,
                            inDate: newDate,
                            isShort: false,
                            outAmount: null,
                            outDate: null,
                            outPrice: null,
                            outSum: null,
                        })

                        if (
                            state.ticker.length &&
                            state.currency &&
                            newDate &&
                            state.inPrice &&
                            state.inAmount
                        ) {
                            props.onChange({
                                ticker: state.ticker,
                                currency: state.currency,
                                date: new Date(),
                                isShort: state.isShort,
                                leverage: state.leverage ? parseFloat(state.leverage) : 0,
                                comment: state.comment,
                                commentTitle: state.commentTitle,
                                exchangeList: [
                                    {
                                        amount: state.inAmount,
                                        inDate: newDate,
                                        inPrice: parseFloat(state.inPrice),
                                        outDate: null,
                                        outPrice: null,
                                    },
                                ],
                                fileList: [],
                            })

                            setState({ ...emptyNewRowInitialState })
                        }
                    }}
                    positionType={'Right'}
                />
            </div>
            <div className={classes.cellSmall}>
                <InputString
                    type={'Default'}
                    value={state.ticker}
                    placeholder={'Тикер'}
                    onChange={(value: string) => {
                        setState({
                            ...state,
                            ticker: value,
                        })
                    }}
                    onFocus={() => null}
                    onBlur={() => {
                        if (
                            state.ticker.length &&
                            state.currency &&
                            (state.inDate || state.outDate) &&
                            (state.inPrice || state.outPrice) &&
                            (state.inAmount || state.outAmount)
                        ) {
                            props.onChange({
                                ticker: state.ticker,
                                currency: state.currency,
                                date: new Date(),
                                isShort: state.isShort,
                                leverage: state.leverage ? parseFloat(state.leverage) : 0,
                                comment: state.comment,
                                commentTitle: state.commentTitle,
                                exchangeList: [
                                    {
                                        amount: state.inAmount
                                            ? state.inAmount
                                            : state.outAmount
                                               ? state.outAmount
                                               : 0,
                                        inDate: state.inDate,
                                        inPrice: state.inPrice ? parseFloat(state.inPrice) : null,
                                        outDate: state.outDate,
                                        outPrice: state.outPrice ? parseFloat(state.outPrice) : null,
                                    },
                                ],
                                fileList: [],
                            })

                            setState({ ...emptyNewRowInitialState })
                        }
                    }}
                    maxLength={10}
                />
            </div>
            <div className={classes.cellSmall}>
                <InputNumber
                    type={'Default'}
                    value={state.inAmount ? state.inAmount.toString() : ''}
                    placeholder={'Кол-во'}
                    onChange={(value: string) => setState({
                        ...state,
                        inAmount: parseInt(value, 10),
                        isShort: false,
                        outAmount: null,
                        outDate: null,
                        outPrice: null,
                        outSum: null,
                    })}
                    onFocus={() => null}
                    onBlur={() => {
                        if (
                            state.ticker.length &&
                            state.currency &&
                            state.inDate &&
                            state.inPrice &&
                            state.inAmount
                        ) {
                            props.onChange({
                                ticker: state.ticker,
                                currency: state.currency,
                                date: new Date(),
                                isShort: state.isShort,
                                leverage: state.leverage ? parseFloat(state.leverage) : 0,
                                comment: state.comment,
                                commentTitle: state.commentTitle,
                                exchangeList: [
                                    {
                                        amount: state.inAmount,
                                        inDate: state.inDate,
                                        inPrice: parseFloat(state.inPrice),
                                        outDate: null,
                                        outPrice: null,
                                    },
                                ],
                                fileList: [],
                            })

                            setState({ ...emptyNewRowInitialState })
                        }
                    }}
                />
            </div>
            <div className={classes.cellSmall}>
                <InputNumber
                    type={'Default'}
                    value={state.inPrice ? state.inPrice : ''}
                    placeholder={'Цена'}
                    onChange={(value: string) => setState({
                        ...state,
                        inPrice: value,
                        isShort: false,
                        outAmount: null,
                        outDate: null,
                        outPrice: null,
                        outSum: null,
                    })}
                    onFocus={() => null}
                    onBlur={() => {
                        if (
                            state.ticker.length &&
                            state.currency &&
                            state.inDate &&
                            state.inPrice &&
                            state.inAmount
                        ) {
                            props.onChange({
                                ticker: state.ticker,
                                currency: state.currency,
                                date: new Date(),
                                isShort: state.isShort,
                                leverage: state.leverage ? parseFloat(state.leverage) : 0,
                                comment: state.comment,
                                commentTitle: state.commentTitle,
                                exchangeList: [
                                    {
                                        amount: state.inAmount,
                                        inDate: state.inDate,
                                        inPrice: parseFloat(state.inPrice),
                                        outDate: null,
                                        outPrice: null,
                                    },
                                ],
                                fileList: [],
                            })

                            setState({ ...emptyNewRowInitialState })
                        }
                    }}
                />
            </div>
            <div className={classes.cellSmall}>
                <InputString
                    type={'Default'}
                    value={state.currency}
                    placeholder={'Валюта'}
                    onChange={(value: string) => {
                        setState({
                            ...state,
                            currency: value,
                        })
                    }}
                    onFocus={() => null}
                    onBlur={() => {
                        if (
                            state.ticker.length &&
                            state.currency &&
                            (state.inDate || state.outDate) &&
                            (state.inPrice || state.outPrice) &&
                            (state.inAmount || state.outAmount)
                        ) {
                            props.onChange({
                                ticker: state.ticker,
                                currency: state.currency,
                                date: new Date(),
                                isShort: state.isShort,
                                leverage: state.leverage ? parseFloat(state.leverage) : 0,
                                comment: state.comment,
                                commentTitle: state.commentTitle,
                                exchangeList: [
                                    {
                                        amount: state.inAmount
                                            ? state.inAmount
                                            : state.outAmount
                                               ? state.outAmount
                                               : 0,
                                        inDate: state.inDate,
                                        inPrice: state.inPrice ? parseFloat(state.inPrice) : null,
                                        outDate: state.outDate,
                                        outPrice: state.outPrice ? parseFloat(state.outPrice) : null,
                                    },
                                ],
                                fileList: [],
                            })

                            setState({ ...emptyNewRowInitialState })
                        }
                    }}
                />
            </div>
            <div className={classes.cellSmall}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={state.inSum ? 'Black' : 'RegentGray'}
                >
                    { state.inSum ? state.inSum.toFixed(fixedCentCount) : 'Сумма' }
                </Text>
            </div>
            <div className={classes.cellSmall}>
                <InputNumber
                    type={'Default'}
                    value={state.leverage ? state.leverage : ''}
                    placeholder={'Сумма'}
                    onChange={(value: string) => {
                        setState({
                            ...state,
                            leverage: value,
                        })
                    }}
                    onFocus={() => null}
                    onBlur={() => null}
                />
            </div>
            <div className={classes.cellSmall}>
                <InputDate
                    type={'Default'}
                    isEnabled={true}
                    selectedDate={state.outDate}
                    onChange={(newDate: Date | null) => {
                        setState({
                            ...state,
                            outDate: newDate,
                            isShort: true,
                            inAmount: null,
                            inDate: null,
                            inPrice: null,
                            inSum: null,
                        })

                        if (
                            state.ticker.length &&
                            state.currency &&
                            newDate &&
                            state.outPrice &&
                            state.outAmount
                        ) {
                            props.onChange({
                                ticker: state.ticker,
                                currency: state.currency,
                                date: new Date(),
                                isShort: state.isShort,
                                leverage: state.leverage ? parseFloat(state.leverage) : 0,
                                comment: state.comment,
                                commentTitle: state.commentTitle,
                                exchangeList: [
                                    {
                                        amount: state.outAmount,
                                        inDate: null,
                                        inPrice: null,
                                        outDate: newDate,
                                        outPrice: parseFloat(state.outPrice),
                                    },
                                ],
                                fileList: [],
                            })

                            setState({ ...emptyNewRowInitialState })
                        }
                    }}
                />
            </div>
            <div className={classes.cellSmall}>
                <InputNumber
                    type={'Default'}
                    value={state.outAmount ? state.outAmount.toString() : ''}
                    placeholder={'Кол-во'}
                    onChange={(value: string) => setState({
                        ...state,
                        outAmount: parseInt(value, 10),
                        isShort: true,
                        inAmount: null,
                        inDate: null,
                        inPrice: null,
                        inSum: null,
                    })}
                    onFocus={() => null}
                    onBlur={() => {
                        if (
                            state.ticker.length &&
                            state.currency &&
                            state.outDate &&
                            state.outPrice &&
                            state.outAmount
                        ) {
                            props.onChange({
                                ticker: state.ticker,
                                currency: state.currency,
                                date: new Date(),
                                isShort: state.isShort,
                                leverage: state.leverage ? parseFloat(state.leverage) : 0,
                                comment: state.comment,
                                commentTitle: state.commentTitle,
                                exchangeList: [
                                    {
                                        amount: state.outAmount,
                                        inDate: null,
                                        inPrice: null,
                                        outDate: state.outDate,
                                        outPrice: parseFloat(state.outPrice),
                                    },
                                ],
                                fileList: [],
                            })

                            setState({ ...emptyNewRowInitialState })
                        }
                    }}
                />
            </div>
            <div className={classes.cellSmall}>
                <InputNumber
                    type={'Default'}
                    value={state.outPrice ? state.outPrice : ''}
                    placeholder={'Цена'}
                    onChange={(value: string) => setState({
                        ...state,
                        outPrice: value,
                        isShort: true,
                        inAmount: null,
                        inDate: null,
                        inPrice: null,
                        inSum: null,
                    })}
                    onFocus={() => null}
                    onBlur={() => {
                        if (
                            state.ticker.length &&
                            state.currency &&
                            state.outDate &&
                            state.outPrice &&
                            state.outAmount
                        ) {
                            props.onChange({
                                ticker: state.ticker,
                                currency: state.currency,
                                date: new Date(),
                                isShort: state.isShort,
                                leverage: state.leverage ? parseFloat(state.leverage) : 0,
                                comment: state.comment,
                                commentTitle: state.commentTitle,
                                exchangeList: [
                                    {
                                        amount: state.outAmount,
                                        inDate: null,
                                        inPrice: null,
                                        outDate: state.outDate,
                                        outPrice: parseFloat(state.outPrice),
                                    },
                                ],
                                fileList: [],
                            })

                            setState({ ...emptyNewRowInitialState })
                        }
                    }}
                />
            </div>
            <div className={classes.cellSmall}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={state.outSum ? 'Black' : 'RegentGray'}
                >
                    { state.outSum ? state.outSum.toFixed(fixedCentCount) : 'Сумма' }
                </Text>
            </div>
            <div className={classes.cellSmall}>
                <Checkbox
                    type={'Default'}
                    isEnabled={true}
                    isSelected={state.isShort}
                    onTap={(isSelected: boolean) => {
                        if (!isSelected) {
                            setState({
                                ...state,
                                isShort: !state.isShort,
                                inAmount: null,
                                inDate: null,
                                inPrice: null,
                                inSum: null,
                            })
                        } else {
                            setState({
                                ...state,
                                isShort: !state.isShort,
                                outAmount: null,
                                outDate: null,
                                outPrice: null,
                                outSum: null,
                            })
                        }

                        if (
                            state.ticker.length &&
                            state.currency &&
                            state.outDate &&
                            state.outPrice &&
                            state.outAmount
                        ) {
                            props.onChange({
                                ticker: state.ticker,
                                currency: state.currency,
                                date: new Date(),
                                isShort: !isSelected,
                                leverage: state.leverage ? parseFloat(state.leverage) : 0,
                                comment: state.comment,
                                commentTitle: state.commentTitle,
                                exchangeList: [
                                    {
                                        amount: state.outAmount,
                                        inDate: null,
                                        inPrice: null,
                                        outDate: state.outDate,
                                        outPrice: parseFloat(state.outPrice),
                                    },
                                ],
                                fileList: [],
                            })

                            setState({ ...emptyNewRowInitialState })
                        }
                    }}
                />
            </div>
            <div className={classes.cellSmall}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'RegentGray'}
                >
                    { 'Результат' }
                </Text>
            </div>
            <div className={classes.cellSmall}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'RegentGray'}
                >
                    { '%' }
                </Text>
            </div>
            <div className={classes.cellBig}>
                <div
                    style={{
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                    }}
                    onClick={() => setState({ ...state, isOpenEditor: true })}
                >
                    <Text
                        type={'Roboto'}
                        sizeType={'SubTitle'}
                        whiteSpace={'PreWrap'}
                        weightType={'Regular'}
                        color={'Black'}
                    >{
                        state.commentTitle
                    }</Text>
                </div>
                <Modal
                    type={'Dark'}
                    isVisible={state.isOpenEditor}
                    onClickLayout={() => setState({ ...state, isOpenEditor: false })}
                >
                    <div style={{
                        width: '50%',
                        height: '50%',
                        minHeight: 480,
                        background: '#FFFFFF',
                        paddingLeft: 20,
                        paddingRight: 20,
                    }}>
                        <TextEditor
                            type={'Default'}
                            title={state.commentTitle}
                            data={state.comment}
                            panelOptionList={null}
                            onClose={() => setState({ ...state, isOpenEditor: false })}
                            onSave={(data: Models.ITextEditorExportData) => {
                                if (
                                    state.ticker.length &&
                                    state.currency &&
                                    (state.inDate || state.outDate) &&
                                    (state.inPrice || state.outPrice) &&
                                    (state.inAmount || state.outAmount) &&
                                    data.text &&
                                    data.title
                                ) {
                                    props.onChange({
                                        ticker: state.ticker,
                                        currency: state.currency,
                                        date: new Date(),
                                        isShort: state.isShort,
                                        leverage: state.leverage ? parseFloat(state.leverage) : 0,
                                        comment: data.text,
                                        commentTitle: data.title,
                                        exchangeList: [
                                            {
                                                amount: state.inAmount
                                                    ? state.inAmount
                                                    : state.outAmount
                                                       ? state.outAmount
                                                       : 0,
                                                inDate: state.inDate,
                                                inPrice: state.inPrice ? parseFloat(state.inPrice) : null,
                                                outDate: state.outDate,
                                                outPrice: state.outPrice ? parseFloat(state.outPrice) : null,
                                            },
                                        ],
                                        fileList: [],
                                    })

                                    setState({ ...emptyNewRowInitialState })
                                }
                            }}
                        />
                    </div>
                </Modal>
            </div>
        </div>
    )
}

export const BillRow: React.FunctionComponent<BillRowProps> = (props: BillRowProps) => {
    const classes = BillRowStyles({ isColor: props.isColor })
    const [state, setState] = React.useState<IState>({
        date: props.date,
        ticker: props.ticker,
        currency: props.currency,
        isShort: props.isShort,
        leverage: props.leverage.toString(),
        comment: props.comment,
        commentTitle: props.commentTitle,
        inDate: props.inDate,
        outDate: props.outDate,
        result: props.result,
        percent: props.percent,
        inAmount: props.inAmount,
        outAmount: props.outAmount,
        inPrice: props.inPrice,
        outPrice: props.outPrice,
        inSum: props.inSum,
        outSum: props.outSum,
        fee: props.fee,
        fileList: props.fileList,
        exchangeList: props.exchangeList,
        isOpenEditor: false,
    })

    React.useEffect(() => {
        setState({
            ...state,
            inAmount: props.inAmount,
            outAmount: props.outAmount,
            inDate: props.inDate,
            outDate: props.outDate,
            inPrice: props.inPrice,
            outPrice: props.outPrice,
            inSum: props.inSum,
            outSum: props.outSum,
            result: props.result,
            percent: props.percent,
            exchangeList: props.exchangeList,
            fileList: props.fileList,
        })
    }, [
        props.exchangeList,
        props.fileList,
    ])

    const fixedCentCount: number = props.centFix === 'Two'
        ? 2
        : props.centFix === 'One'
            ? 1
            : 0

    return (
        <div className={classes.rowContainer}>
            <div
                className={classes.cellSmall}
                onClick={() => props.onModalExchange(props.id, state.exchangeList)}
            >
                <InputDate
                    type={'Default'}
                    isEnabled={false}
                    selectedDate={state.inDate}
                    onChange={(newDate: Date | null) => {
                        setState({ ...state, inDate: newDate })

                        if (state.ticker.length && state.exchangeList && state.currency) {
                            props.onChange({
                                id: props.id,
                                ticker: state.ticker,
                                currency: state.currency,
                                date: new Date(),
                                isShort: state.isShort,
                                leverage: state.leverage ? parseFloat(state.leverage) : 0,
                                comment: state.comment,
                                commentTitle: state.commentTitle,
                                exchangeList: state.exchangeList.map((value: BillDataExchangeItem) => ({
                                    amount: value.amount,
                                    inDate: value.inDate,
                                    outDate: value.outDate,
                                    inPrice: value.inPrice,
                                    outPrice: value.outPrice,
                                })),
                                fileList: [],
                                isNewRow: false,
                            })
                        }
                    }}
                    positionType={'Right'}
                />
            </div>
            <div className={classes.cellSmall}>
                <InputString
                    type={'Default'}
                    value={state.ticker}
                    placeholder={''}
                    onChange={(value: string) => setState({ ...state, ticker: value })}
                    onFocus={() => null}
                    onBlur={() => {
                        if (state.ticker.length && state.exchangeList && state.currency) {
                            props.onChange({
                                id: props.id,
                                ticker: state.ticker,
                                currency: state.currency,
                                date: new Date(),
                                isShort: state.isShort,
                                leverage: state.leverage ? parseFloat(state.leverage) : 0,
                                comment: state.comment,
                                commentTitle: state.commentTitle,
                                exchangeList: state.exchangeList.map((value: BillDataExchangeItem) => ({
                                    amount: value.amount,
                                    inDate: value.inDate,
                                    outDate: value.outDate,
                                    inPrice: value.inPrice,
                                    outPrice: value.outPrice,
                                })),
                                fileList: [],
                                isNewRow: false,
                            })
                        }
                    }}
                    maxLength={10}
                />
            </div>
            <div
                className={classes.cellSmall}
                onClick={() => props.onModalExchange(props.id, state.exchangeList)}
            >
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={state.inAmount ? 'Black' : 'RegentGray'}
                    align={'Left'}
                >
                    { state.inAmount ? `${state.inAmount} =` : 'Кол-во' }
                </Text>
            </div>
            <div
                className={classes.cellSmall}
                onClick={() => props.onModalExchange(props.id, state.exchangeList)}
            >
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'PreWrap'}
                    weightType={'Regular'}
                    color={state.inPrice ? 'Black' : 'RegentGray'}
                    align={'Center'}
                >
                    { state.inPrice ? state.inPrice.toFixed(fixedCentCount) : 'Цена' }
                </Text>
            </div>
            <div className={classes.cellSmall}>
                <InputString
                    type={'Default'}
                    value={state.currency}
                    placeholder={''}
                    onChange={(value: string) => setState({ ...state, currency: value })}
                    onFocus={() => null}
                    onBlur={() => {
                        if (state.ticker.length && state.exchangeList && state.currency) {
                            props.onChange({
                                id: props.id,
                                ticker: state.ticker,
                                currency: state.currency,
                                date: new Date(),
                                isShort: state.isShort,
                                leverage: state.leverage ? parseFloat(state.leverage) : 0,
                                comment: state.comment,
                                commentTitle: state.commentTitle,
                                exchangeList: state.exchangeList.map((value: BillDataExchangeItem) => ({
                                    amount: value.amount,
                                    inDate: value.inDate,
                                    outDate: value.outDate,
                                    inPrice: value.inPrice,
                                    outPrice: value.outPrice,
                                })),
                                fileList: [],
                                isNewRow: false,
                            })
                        }
                    }}
                />
            </div>
            <div className={classes.cellSmall}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={state.inSum ? 'Black' : 'RegentGray'}
                >
                    { state.inSum ? state.inSum.toFixed(fixedCentCount) : 'Сумма' }
                </Text>
            </div>
            <div className={classes.cellSmall}>
                <InputNumber
                    type={'Default'}
                    value={state.leverage ? state.leverage.toString() : ''}
                    placeholder={'Сумма'}
                    onChange={(value: string) => {
                        setState({ ...state, leverage: value })
                    }}
                    onFocus={() => null}
                    onBlur={() => {
                        if (state.ticker.length && state.exchangeList && state.currency && state.leverage) {
                            props.onChange({
                                id: props.id,
                                ticker: state.ticker,
                                currency: state.currency,
                                date: new Date(),
                                isShort: state.isShort,
                                leverage: state.leverage ? parseFloat(state.leverage) : 0,
                                comment: state.comment,
                                commentTitle: state.commentTitle,
                                exchangeList: state.exchangeList.map((value: BillDataExchangeItem) => ({
                                    amount: value.amount,
                                    inDate: value.inDate,
                                    outDate: value.outDate,
                                    inPrice: value.inPrice,
                                    outPrice: value.outPrice,
                                })),
                                fileList: [],
                                isNewRow: false,
                            })
                        }
                    }}
                />
            </div>
            <div
                className={classes.cellSmall}
                onClick={() => props.onModalExchange(props.id, state.exchangeList)}
            >
                <InputDate
                    type={'Default'}
                    isEnabled={false}
                    selectedDate={state.outDate}
                    onChange={(newDate: Date | null) => {
                        setState({ ...state, outDate: newDate })

                        if (state.ticker.length && state.exchangeList && state.currency) {
                            props.onChange({
                                id: props.id,
                                ticker: state.ticker,
                                currency: state.currency,
                                date: new Date(),
                                isShort: state.isShort,
                                leverage: state.leverage ? parseFloat(state.leverage) : 0,
                                comment: state.comment,
                                commentTitle: state.commentTitle,
                                exchangeList: state.exchangeList.map((value: BillDataExchangeItem) => ({
                                    amount: value.amount,
                                    inDate: value.inDate,
                                    outDate: value.outDate,
                                    inPrice: value.inPrice,
                                    outPrice: value.outPrice,
                                })),
                                fileList: [],
                                isNewRow: false,
                            })
                        }
                    }}
                />
            </div>
            <div
                className={classes.cellSmall}
                onClick={() => props.onModalExchange(props.id, state.exchangeList)}
            >
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={state.outAmount ? 'Black' : 'RegentGray'}
                    align={'Left'}
                >
                    { state.outAmount ? `${state.outAmount} =` : 'Кол-во' }
                </Text>
            </div>
            <div
                className={classes.cellSmall}
                onClick={() => props.onModalExchange(props.id, state.exchangeList)}
            >
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'PreWrap'}
                    weightType={'Regular'}
                    color={state.outPrice ? 'Black' : 'RegentGray'}
                    align={'Center'}
                >
                    { state.outPrice ? state.outPrice.toFixed(fixedCentCount) : 'Цена' }
                </Text>
            </div>
            <div className={classes.cellSmall}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={state.outSum ? 'Black' : 'RegentGray'}
                >
                    { state.outSum ? state.outSum.toFixed(fixedCentCount) : 'Сумма' }
                </Text>
            </div>
            <div className={classes.cellSmall}>
                <Checkbox
                    type={'Default'}
                    isEnabled={false}
                    isSelected={state.isShort}
                    onTap={(isSelected: boolean) => null}
                />
            </div>
            <div className={classes.cellSmall}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={
                        state.result === null
                            ? 'Black'
                            : state.result > 0
                                ? 'Green'
                                : 'Red'
                    }
                >
                    {
                        state.result !== null
                            ? state.result.toFixed(fixedCentCount)
                            : 'Сделка не завершена'
                    }
                </Text>
            </div>
            <div className={classes.cellSmall}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={
                        state.percent === null
                            ? 'RegentGray'
                            : state.percent > 0
                                ? 'Green'
                                : 'Red'
                    }
                >
                    {
                        state.percent !== null
                            ? (state.percent * 100).toFixed(2) + ' %'
                            : '%'
                        }
                </Text>
            </div>
            <div className={classes.cellBig}>
                <div
                    style={{
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                    }}
                    onClick={() => setState({ ...state, isOpenEditor: true })}
                >
                    <Text
                        type={'Roboto'}
                        sizeType={'SubTitle'}
                        whiteSpace={'PreWrap'}
                        weightType={'Regular'}
                        color={'Black'}
                    >{
                        state.commentTitle
                            ? state.commentTitle.slice(0, 10) + '...'
                            : null
                    }</Text>
                </div>
                <Modal
                    type={'Dark'}
                    isVisible={state.isOpenEditor}
                    onClickLayout={() => setState({ ...state, isOpenEditor: false })}
                >
                    <div style={{
                        width: '50%',
                        height: '50%',
                        minHeight: 480,
                        background: '#FFFFFF',
                        paddingLeft: 20,
                        paddingRight: 20,
                    }}>
                        <TextEditor
                            type={'Default'}
                            title={state.commentTitle}
                            data={state.comment}
                            panelOptionList={null}
                            onClose={() => setState({ ...state, isOpenEditor: false })}
                            onSave={(data: Models.ITextEditorExportData) => {
                                setState({
                                    ...state,
                                    commentTitle: data.title,
                                    comment: data.text,
                                    isOpenEditor: false,
                                })

                                if (state.ticker && state.exchangeList && state.currency && data.title && data.text) {
                                    props.onChange({
                                        id: props.id,
                                        ticker: state.ticker,
                                        currency: state.currency,
                                        date: new Date(),
                                        isShort: state.isShort,
                                        leverage: state.leverage ? parseFloat(state.leverage) : 0,
                                        comment: data.text,
                                        commentTitle: data.title,
                                        exchangeList: state.exchangeList.map((item: BillDataExchangeItem) => ({
                                            amount: item.amount,
                                            inDate: item.inDate,
                                            outDate: item.outDate,
                                            inPrice: item.inPrice,
                                            outPrice: item.outPrice,
                                        })),
                                        fileList: [],
                                        isNewRow: false,
                                    })
                                }
                            }}
                        />
                    </div>
                </Modal>
            </div>
            <div className={classes.cellClose}>
                <Button
                    type={'Icon'}
                    isEnabled={true}
                    isLoading={false}
                    onClick={() => {
                        props.onChange({
                            id: props.id,
                            ticker: '',
                            currency: '',
                            date: new Date(),
                            isShort: false,
                            leverage: 0,
                            comment: '',
                            commentTitle: '',
                            exchangeList: [],
                            fileList: [],
                            isNewRow: false,
                            isDeleteRow: true,
                        })
                    }}
                >
                    <Icon
                        type={'Close'}
                        size={'Small'}
                    />
                </Button>
            </div>
        </div>
    )
}
