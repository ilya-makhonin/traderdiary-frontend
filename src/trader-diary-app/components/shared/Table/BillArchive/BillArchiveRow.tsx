import React from 'react'
import moment from 'moment'

import {
    Checkbox,
    Modal,
    Text,
} from 'trader-diary-app'

import { TextArea } from '../Input/TextArea/TextArea'

import { BillArchiveRowProps } from '../type'

import { BillRowStyles } from './BillArchiveStyles'

interface IState {
    isOpenEditor: boolean,
}

export const BillArchiveRow: React.FunctionComponent<BillArchiveRowProps> = (props: BillArchiveRowProps) => {
    const classes = BillRowStyles({ isColor: props.isColor })
    const [state, setState] = React.useState<IState>({
        isOpenEditor: false
    })

    return (
        <div className={classes.rowContainer}>
            <div className={classes.cellSmall}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'PreWrap'}
                    weightType={'Regular'}
                    color={'Black'}
                    align={'Center'}
                >
                    {
                    props.inDate
                        ? moment(props.inDate).format('DD.MM.YYYY').toString()
                        : null
                    }
                </Text>
            </div>
            <div className={classes.cellSmall}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'PreWrap'}
                    weightType={'Regular'}
                    color={'Black'}
                    align={'Center'}
                >
                    { props.ticker }
                </Text>
            </div>
            <div
                className={classes.cellSmall}
                onClick={() => props.onGetExchange(props.exchangeList)}
            >
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'Black'}
                    align={'Left'}
                >
                    { props.inAmount }
                </Text>
            </div>
            <div className={classes.cellSmall}>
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
            <div className={classes.cellSmall}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'PreWrap'}
                    weightType={'Regular'}
                    color={'Black'}
                    align={'Center'}
                >
                    { props.currency }
                </Text>
            </div>
            <div className={classes.cellSmall}>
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
            <div className={classes.cellSmall}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'PreWrap'}
                    weightType={'Regular'}
                    color={'Black'}
                    align={'Center'}
                >
                    { '' }
                </Text>
            </div>
            <div className={classes.cellSmall}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'PreWrap'}
                    weightType={'Regular'}
                    color={'Black'}
                    align={'Center'}
                >
                    {
                    props.inDate
                        ? moment(props.outDate).format('DD.MM.YYYY').toString()
                        : null
                    }
                </Text>
            </div>
            <div
                className={classes.cellSmall}
                onClick={() => props.onGetExchange(props.exchangeList)}
            >
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'Black'}
                    align={'Left'}
                >
                    { props.outAmount }
                </Text>
            </div>
            <div className={classes.cellSmall}>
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
            <div className={classes.cellSmall}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={'Black'}
                >
                    { props.outSum }
                </Text>
            </div>
            <div className={classes.cellSmall}>
                <Checkbox
                    type={'Default'}
                    isEnabled={false}
                    isSelected={props.isShort}
                    onTap={() => null}
                />
            </div>
            <div className={classes.cellSmall}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={props.result > 0 ? 'Green' : 'Red'}
                >
                    { props.result ? props.result.toFixed(2) : '' }
                </Text>
            </div>
            <div className={classes.cellSmall}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    whiteSpace={'Normal'}
                    weightType={'Regular'}
                    color={props.result > 0 ? 'Green' : 'Red'}
                >
                    { props.percent ? props.percent.toFixed(2) + ' %' : '' }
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
                        props.commentTitle
                    }</Text>
                </div>
                <Modal
                    type={'Dark'}
                    isVisible={state.isOpenEditor}
                    onClickLayout={() => setState({ ...state, isOpenEditor: false })}
                >
                    <div style={{ width: '50%', height: '50%' }}>
                        <div
                            style={{
                                width: '100%',
                                paddingBottom: 6,
                                background: '#FFFFFF',
                                border: '1px solid rgba(0, 65, 102, 0.7)',
                                boxShadow: '0px 4px 4px rgba(0, 32, 51, 0.04), 0px 8px 24px rgba(0, 32, 51, 0.12)',
                                borderRadius: 4,
                                boxSizing: 'border-box',
                                padding: 10,
                                marginBottom: 5,
                            }
                        }>
                            <Text
                                type={'Roboto'}
                                sizeType={'SubTitle'}
                                whiteSpace={'PreWrap'}
                                weightType={'Regular'}
                                color={'Black'}
                            >{
                                props.commentTitle
                            }</Text>
                        </div>
                        <TextArea
                            type={'Default'}
                            value={props.comment}
                            placeholder={'placeholder'}
                            onSave={(value: string) => {
                                setState({ ...state, isOpenEditor: false })
                            }}
                            onFocus={() => null}
                            onBlur={() => null}
                            isFocus={false}
                        />
                    </div>
                </Modal>
            </div>
        </div>
    )
}
