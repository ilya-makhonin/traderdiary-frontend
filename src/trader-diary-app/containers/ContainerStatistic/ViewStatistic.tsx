/**
 * Container of Statistic.
 *
 * @author Makhonin I.V.
 */

import React from 'react'
import { connect } from 'react-redux'

import {

    Diagram,
    Dropdown,
    Icon,
    ListStatistic,
    Popover,

    StatisticDatePeriodComposite,
    TitleComposite,

    ColorsPlatform,
    Config,
    GlobalUtil,

} from 'trader-diary-app'

import { getStatisticMenu } from '../../common/Util'

import { Service } from 'trader-diary-service'

import './ViewStatisticStyles.css'

import {
    mapStateToProps,
    mapDispatchToProps,

    IProps,
} from './StatisticConnection'

const Content = (props: IProps) => {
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
                                onClickConfirm={() => props.performInputDate()}
                                onClickClose={() => props.performInputDatePeriodSelectOff()}
                            />
                        </Popover>
                    )
                }}
            />
            <div className={'StatisticContentContainer'}>
                <div className={'StatisticContentOptionList'}>
                    <ListStatistic
                        type={'Default'}
                        dataList={getStatisticMenu()}
                        inputMode={props.inputMode}
                        onChange={props.performInputMode}
                    />
                </div>
                <div className={'StatisticContentGraph'}>
                    <Diagram
                        type={'Default'}
                        dataList={
                            props.inputDiagramDataList
                                ? props.inputDiagramDataList
                                : []
                        }
                    />
                </div>
                {
                    props.inputMode === 'Stock'
                        ? <div>
                            <Dropdown
                                type={'Default'}
                                isEnabled={props.ticker.phase === 'Success'}
                                dataList={
                                    props.ticker.data
                                        ? props.ticker.data.map((value: Service.ITickerResponseItem) => {
                                            return {
                                                id: value.value,
                                                title: value.value,
                                            }
                                        })
                                        : []
                                }
                                selectedItem={props.inputTicker}
                                onChange={(value: string) => props.performInputTicker(value)}
                            />
                        </div>
                        : null
                }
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
