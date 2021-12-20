/**
 * Container of All Mashines.
 *
 * @author Makhonin I.V.
 */

import React from 'react'
import { connect } from 'react-redux'

import {
    Text,
    View,

    CarPositionComposite,

    Config,
    GlobalUtil,

    Models as ModelsPlatform,
} from 'trader-diary-app'

import { Models } from 'trader-diary-app'

import * as ThunkAllMashines from '../../redux/thunk/ThunkAllMashines'
import * as ModelsAllMashines from '../../models/ModelsAllMashines'

import './ViewAllMashinesStyles.css'

class ContainerAllMashines extends React.PureComponent<IProps> {
    setIntervalIndex: number | undefined
    isDev: boolean = Config.getIsDevelopmentMode()

    componentDidMount() {
        this.props.performContainerInit()

        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' componentDidMount')
    }

    componentDidUpdate() {
        // Method for calling some function after container updated
        if (this.setIntervalIndex === undefined) {
            this.setIntervalIndex = window.setInterval(() => {
                this.props.callGetSprinkler()
            }, 5000)
        }

        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' ComponentDidUpdate')
    }

    render() {

        GlobalUtil.checkTime.performanceCheckStart(this.props.containerName)

        const result: React.ReactElement<Element> = (
            <div>Component</div>
        )

        GlobalUtil.checkTime.performanceCheckStop(this.props.containerName, 100, this.isDev)

        return result
    }

    componentWillUnmount() {
        clearInterval(this.setIntervalIndex)
        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' componentWillUnmount')
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ContainerAllMashines)
