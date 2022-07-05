/**
 * Container of Goal.
 *
 * @author Makhonin I.V.
 */

import React from 'react'
import { connect } from 'react-redux'

import {

    TitleComposite,

    Config,
    GlobalUtil,

} from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import { Goal } from '../../components/shared/Table'

import './ViewGoalStyles.css'

import {
    mapStateToProps,
    mapDispatchToProps,

    IProps,
} from './GoalConnection'

const Content = (props: IProps) => {
    return (
        <div className={'GoalContainer'}>
            <TitleComposite
                type={'Default'}
                title={'Мои цели'}
            />
            <div className={'GoalTableContainer'}>
                <Goal
                    type={'Default'}
                    dataList={props.goal.data ? props.goal.data.data : []}
                    isDataLoading={false}
                    getNewData={() => null}
                    onChange={() => null}
                />
            </div>
        </div>
    )
}

class ContainerGoal extends React.PureComponent<IProps> {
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

export default connect(mapStateToProps, mapDispatchToProps)(ContainerGoal)
