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

import { Models } from 'trader-diary-app'

import ContainerPreauthorization from '../ContainerPreauthorization/ViewPreauthorization'
import ContainerAuthorized from '../ContainerAuthorized/ViewAuthorized'

export type IProps = IStateProps & IOwnProps

export interface IOwnProps {
    containerName: string,
}

export interface IStateProps  {
    inputAuthorized: boolean,
}

const renderContainerByRoute = (props: IProps): React.ReactElement<Element> => {
    // TODO - Add routing

    if (props.inputAuthorized) {
        return <ContainerAuthorized containerName={'ContainerAuthorized'} />
    }

    return <ContainerPreauthorization containerName={'ContainerPreauthorization'} />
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

const mapStateToProps = (state: Models.IRootState): IStateProps => {
    return {
        inputAuthorized: state.reducerAuthorization.inputAuthorized,
    }
}

const mapDispatchToProps = (dispatch: Function): any => {
    return {}
}

export default connect(
    mapStateToProps,
    mapDispatchToProps,
    /** It's place for mapping redux state and redux dispatch */
)(ContainerWateringApp)
