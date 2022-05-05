/**
 * Container of TraderDiary.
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

import {
    mapStateToProps,
    mapDispatchToProps,

    IProps,
} from './TraderDiaryConnection'

import {
    Route,
    Routes,
} from 'react-router-dom'

import {
    routeArchive,
    routeBillArchive,
    allRouteList,
} from '../../modules/Routes'

// TODO - Authorization
// import ContainerAuthorization from '../ContainerAuthorization/ViewAuthorization'

// Only for prototype
import { FooterMirasCopyright } from '../shared/Copyright/Copyright'

const renderContainerByRoute = (props: IProps): React.ReactElement<Element> => {
    // TODO - Authorization
    // if (!props.inputAuthorization) {
    //     return <ContainerAuthorization containerName={'ContainerAllMashines'} />
    // }

    return (
        <div>
            <Routes>
                {
                    allRouteList.map((item: Models.IRouteItem, index: number) => {
                        return (
                            <Route
                                path={item.path}
                                element={item.getComponent()}
                                key={`ViewTraderDiary-Route-Path[${item.path}]-${index}`}
                            />
                        )
                    })
                }
                <Route
                    path={routeArchive.path}
                    element={routeArchive.getComponent()}
                >
                    <Route
                        path={routeBillArchive.path}
                        element={routeBillArchive.getComponent()}
                    />
                </Route>
            </Routes>
            <FooterMirasCopyright />
        </div>
    )
}

class ContainerTraderDiary extends React.PureComponent<IProps> {
    isDev: boolean = Config.getIsDevelopmentMode()

    componentDidMount() {
        // Method for calling some function after container mounting
        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' componentDidMount')
    }

    componentDidUpdate() {
        // Method for calling some function after container updated
        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' componentDidUpdate')
    }

    render() {
        return renderContainerByRoute(this.props)
    }

    componentWillUnmount() {
        // Method for calling some function after container updated
        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' componentWillUnmount')
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ContainerTraderDiary)
