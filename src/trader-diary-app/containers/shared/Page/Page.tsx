/**
 * Container of Page.
 *
 * @author Makhonin I.V.
 */

import React from 'react'
import { connect } from 'react-redux'

import {
    HeaderComposite,

    Config,
    GlobalUtil,
} from 'trader-diary-app'

import {
    ContainerMain,
    ContainerNote,
    ContainerLibrary,
    ContainerGoal,
    ContainerWatch,
    ContainerStatistic,
    ContainerBill,
    ContainerBillArchive,
} from 'trader-diary-app'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import { PerformSignOut } from '../../../models/ModelsAuthorization'

import {
    linkContact,
    headerPageLinkList,
} from '../../../modules/Routes'

import * as ThunkAuthorization from '../../../redux/thunk/ThunkAuthorization'

import './PageStyles.css'

interface IDispatchProps {
    performSignOut: PerformSignOut,
}

const renderContainerByType = (containerType: Enums.ContainerPageType) => {
    switch (containerType) {
        case 'Goal':
            return <ContainerGoal containerName={'ContainerGoal'} />
        case 'Library':
            return <ContainerLibrary containerName={'ContainerLibrary'} />
        case 'Note':
            return <ContainerNote containerName={'ContainerNote'} />
        case 'Statistic':
            return <ContainerStatistic containerName={'ContainerStatistic'} />
        case 'Watch':
            return <ContainerWatch containerName={'ContainerWatch'} />
        case 'Bill':
            return <ContainerBill containerName={'ContainerBill'} />
        case 'Archive':
            return <ContainerBillArchive  containerName={'ContainerBillArchive'} />
        default:
            return <ContainerMain containerName={'ContainerMain'} />
    }
}

class ContainerPage extends React.PureComponent<Models.IContainerPageProps & IDispatchProps> {
    isDev: boolean = Config.getIsDevelopmentMode()

    componentDidMount() {
        // Method for calling some function after container mounting
        GlobalUtil.logger.log(
            this.isDev, 'ContainerPage ' + this.props.type + ' componentDidMount'
        )
    }

    componentDidUpdate() {
        // Method for calling some function after container updated
        GlobalUtil.logger.log(
            this.isDev, 'ContainerPage ' + this.props.type + ' componentDidUpdate'
        )
    }

    render() {
        return (
            <div className={'ContainerPage'}>
                <div className={'ContainerPageNavigation'}>
                    <HeaderComposite
                        type={'Default'}
                        sectionList={headerPageLinkList}
                        connectLink={linkContact}
                        performLogout={this.props.performSignOut}
                    />
                </div>
                { renderContainerByType(this.props.type) }
            </div>
        )
    }

    componentWillUnmount() {
        // Method for calling some function after container updated
        GlobalUtil.logger.log(
            this.isDev, 'ContainerPage ' + this.props.type + ' componentWillUnmount'
        )
    }
}

const mapStateToProps = (state: any): any => {
    return {}
}

const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        performSignOut: (): void => {
            dispatch(ThunkAuthorization.performSignOut())
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ContainerPage)
