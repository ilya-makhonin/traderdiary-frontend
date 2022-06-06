/**
 * Container of Statistic.
 *
 * @author Makhonin I.V.
 */

import React from 'react'
import { connect } from 'react-redux'

import {

    Diagram,
    Icon,
    List,
    Popover,

    StatisticDatePeriodComposite,
    TitleComposite,

    Config,
    GlobalUtil,

} from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import './ViewStatisticStyles.css'

import {
    mapStateToProps,
    mapDispatchToProps,

    IProps,
} from './StatisticConnection'

const Content = (props: IProps) => {
    const dataList: Models.ILinkItem[] = [
        {
            title: 'Главные показатели',
            path: '',
            onClick: () => null,
        },
        {
            title: 'Пополнение/Снятие',
            path: '',
            onClick: () => null,
        },
        {
            title: 'Оборот',
            path: '',
            onClick: () => null,
        },
        {
            title: 'Статистика по акции',
            path: '',
            onClick: () => null,
        },
        {
            title: 'Лонг/Шорт',
            path: '',
            onClick: () => null,
        },
        {
            title: 'Дополнительные расходы ',
            path: '',
            onClick: () => null,
        },
    ]

    return (
        <div className={'StatisticContainer'}>
            <TitleComposite
                type={'Default'}
                title={'Статистика'}
                description={'относительно всего количества сделок за выбранный период'}
                getRightContent={() => {
                    return (
                        <Popover
                            type={'Default'}
                            target={
                                <Icon
                                    type={'CalendarWithDate'}
                                    size={'Medium'}
                                />
                            }
                            isOpen={props.inputDatePeriodSelect}
                            onTapTarget={() => {
                                if (props.inputDatePeriodSelect) {
                                    props.performInputDatePeriodSelectOff()
                                    return
                                }

                                props.performInputDatePeriodSelectOn()
                            }}
                        >
                            <StatisticDatePeriodComposite
                                type={'Default'}
                                startDate={props.inputStartDate}
                                endDate={props.inputEndDate}
                                onChangeStartDate={(newDate: Date) => props.performInputStartDate(newDate)}
                                onChangeEndDate={(newDate: Date) => props.performInputEndDate(newDate)}
                                onClickConfirm={() => null}
                                onClickClose={() => props.performInputDatePeriodSelectOff()}
                            />
                        </Popover>
                    )
                }}
            />
            <div className={'StatisticContentContainer'}>
                <div className={'StatisticContentOptionList'}>
                    <List
                        type={'StatisticList'}
                        dataList={dataList}
                    />
                </div>
                <div className={'StatisticContentGraph'}>
                    <Diagram
                        type={'Default'}
                        dataList={[
                            {
                                title: 'Балансное перекрытие',
                                value: 5,
                            },
                            {
                                title: 'Убыточные сделки',
                                value: 5,
                            },
                            {
                                title: 'Общий убыток',
                                value: 5,
                            },
                            {
                                title: 'Прибыльные сделки ',
                                value: 10,
                            },
                            {
                                title: 'Общая прибыль',
                                value: 2,
                            },
                        ]}
                    />
                </div>
            </div>
        </div>
    )
}

class ContainerStatistic extends React.PureComponent<IProps> {
    setIntervalIndex: number | undefined
    isDev: boolean = Config.getIsDevelopmentMode()

    componentDidMount() {
        this.props.performContainerInit()

        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' componentDidMount')
    }

    componentDidUpdate() {
        // Method for calling some function after container updated
        // if (this.setIntervalIndex === undefined) {
        //     this.setIntervalIndex = window.setInterval(() => {}, 5000)
        // }

        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' ComponentDidUpdate')
    }

    render() {

        GlobalUtil.checkTime.performanceCheckStart(this.props.containerName)

        const result: React.ReactElement<Element> = <Content {...this.props} />

        GlobalUtil.checkTime.performanceCheckStop(this.props.containerName, 100, this.isDev)

        return result
    }

    componentWillUnmount() {
        clearInterval(this.setIntervalIndex)
        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' componentWillUnmount')
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ContainerStatistic)
