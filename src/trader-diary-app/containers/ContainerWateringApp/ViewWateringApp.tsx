/**
 * Container of WateringApp.
 *
 * @author Makhonin I.V.
 */

import React from 'react'
import { connect } from 'react-redux'

import {
    Config,
    GlobalUtil,
} from 'trader-diary-app'

import { Models } from 'trader-diary-models'
import { State } from 'trader-diary-app'

import {
    mapStateToProps,
    mapDispatchToProps,

    IProps,
} from './WateringAppConnection'

import {
    Link,
    Route,
    Routes,
    BrowserRouter,

} from 'react-router-dom'

import ContainerAllMashines from '../ContainerAllMashines/ViewAllMashines'

const renderContainerByRoute = (props: IProps): React.ReactElement<Element> => {
    return (
        <div>
            <Link to="/">Main</Link>
            <Link to="/other">Other</Link>
            <Routes>
                <Route path="/other" element={<div>Other</div>} />
                <Route path="/" element={<ContainerAllMashines containerName={'ContainerAllMashines'} />} />
            </Routes>
        </div>
    )
}

class ContainerWateringApp extends React.PureComponent<IProps> {
    isDev: boolean = Config.getIsDevelopmentMode()

    componentDidMount() {
        // Method for calling some function after container mounting
        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' componentDidMount')
    }

    componentDidUpdate() {
        // Method for calling some function after container updated
        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' ComponentDidUpdate')
    }

    render() {
        // TODO - Add routing
        return renderContainerByRoute(this.props)
    }

    componentWillUnmount() {
        // Method for calling some function after container updated
        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' componentWillUnmount')
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ContainerWateringApp)
