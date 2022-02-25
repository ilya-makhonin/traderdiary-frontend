/**
 * Container of Watch.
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

import { Watch } from '../../components/shared/Table'

import './ViewWatchStyles.css'

import {
    mapStateToProps,
    mapDispatchToProps,

    IProps,
} from './WatchConnection'

const Content = (props: IProps) => {
    return (
        <div className={'WatchContainer'}>
            <TitleComposite
                type={'Default'}
                title={'Наблюдения'}
            />
            <div className={'WatchTableContainer'}>
                <Watch
                    type={'Default'}
                    dataList={props.watch.data ? props.watch.data.data : []}
                />
            </div>
        </div>
    )
}

class ContainerWatch extends React.PureComponent<IProps> {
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

export default connect(mapStateToProps, mapDispatchToProps)(ContainerWatch)
