import React from 'react'
import { Link } from 'react-router-dom'

import {
    Button,
    Icon,
    Text,

    ColorsPlatform,
} from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import moment from 'moment'

import ArchiveCompositeStyles from './ArchiveCompositeStyles'

const renderHeader = (props: Models.IArchiveCompositeProps) => {
    const classes = ArchiveCompositeStyles()

    return (
        <div className={classes.header}>
            <div className={classes.headerDate}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    weightType={'Regular'}
                    whiteSpace={'Normal'}
                    color={'White'}
                    align={'Center'}
                >
                    Дата архивации
                </Text>
            </div>
            <div className={classes.headerTitle}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    weightType={'Regular'}
                    whiteSpace={'Normal'}
                    color={'White'}
                >
                    Оглавление
                </Text>
            </div>
            <div className={classes.headerPeriod}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    weightType={'Regular'}
                    whiteSpace={'Normal'}
                    color={'White'}
                >
                    Период архивации
                </Text>
            </div>
        </div>
    )
}

const renderBody = (props: Models.IArchiveCompositeProps) => {
    const classes = ArchiveCompositeStyles()

    return (
        <div className={classes.body}>
            {
                props.dataList
                    ? props.dataList.map((value: Models.IArchiveCompositeDataItem, index: number) => {
                        const strData: string = JSON.stringify(value)

                        return (
                            <div
                                className={classes.bodyRow}
                                style={{
                                    backgroundColor:  index % 2 === 0
                                        ? ColorsPlatform.getColorsByType('White')
                                        : ColorsPlatform.getColorsByType('LightCobalt'),
                                }}
                                key={`ArchiveComposite-${strData}-Row`}
                            >
                                <Link
                                    to={value.path}
                                    key={`ArchiveComposite-${strData}-Link`}
                                >
                                    <div
                                        className={classes.bodyRowInner}
                                        onClick={() => props.onArciveBill(value.billId)}
                                    >
                                        <div className={classes.bodyRowDate}>
                                            <Text
                                                type={'Roboto'}
                                                sizeType={'SubTitle'}
                                                weightType={'Light'}
                                                whiteSpace={'Normal'}
                                                color={'Black'}
                                                align={'Center'}
                                            >
                                                { moment(value.date).format('DD.MM.YYYY') }
                                            </Text>
                                        </div>
                                        <div className={classes.bodyRowTitle}>
                                            <Text
                                                type={'Roboto'}
                                                sizeType={'SubTitle'}
                                                weightType={'Light'}
                                                whiteSpace={'Normal'}
                                                color={'Black'}
                                                align={'Center'}
                                            >
                                                { value.title }
                                            </Text>
                                        </div>
                                        <div className={classes.bodyRowPeriod}>
                                            <Text
                                                type={'Roboto'}
                                                sizeType={'SubTitle'}
                                                weightType={'Light'}
                                                whiteSpace={'Normal'}
                                                color={'Black'}
                                                align={'Center'}
                                            >
                                                { `${moment(value.period.start).format('DD.MM.YYYY')} - ${moment(value.period.end).format('DD.MM.YYYY')}` }
                                            </Text>
                                        </div>
                                        <div className={classes.bodyRowButton}>
                                            {
                                                false
                                                    ? <Button
                                                        type={'RoundIcon'}
                                                        isEnabled={true}
                                                        isLoading={false}
                                                        onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                                                            event.preventDefault()
                                                        }}
                                                    >
                                                        <Icon
                                                            type={'Trash'}
                                                            size={'Regular'}
                                                        />
                                                    </Button>
                                                    : null
                                            }
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        )
                    })
                    : null
            }
        </div>
    )
}

const ArchiveComposite: React.FunctionComponent<Models.IArchiveCompositeProps> = (props: Models.IArchiveCompositeProps): React.ReactElement<Models.IArchiveCompositeProps> => {
    if (props.type !== 'Default') {
        return <div />
    }

    const classes = ArchiveCompositeStyles()

    return (
        <div className={classes.container}>
            { renderHeader(props) }
            { renderBody(props) }
        </div>
    )
}

export default ArchiveComposite
