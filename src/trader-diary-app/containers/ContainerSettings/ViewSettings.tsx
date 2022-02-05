/**
 * Container of Settings.
 *
 * @author Makhonin I.V.
 */

import React from 'react'
import { connect } from 'react-redux'
import { Link } from 'react-router-dom'

import {

    Button,
    Icon,
    List,
    NavigateButton,

    TitleComposite,

    Config,
    GlobalUtil,

} from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import {
    linkContact,
    pageLinkList,
} from '../../modules/Routes'

import './ViewSettingsStyles.css'

import {
    mapStateToProps,
    mapDispatchToProps,

    IProps,
} from './SettingsConnection'

const renderHeader = (props: IProps) => {
    return (
        <div className={'MainHeaderContainer'}>
            <div className={'MainHeaderLogo'}>
                <Icon
                    type={'BlueLogo'}
                    size={'Logo'}
                />
            </div>
            <div className={'MainHeaderControl'}>
                <div className={'MainHeaderContact'}>
                    <Link to={linkContact.path}>
                        <NavigateButton
                            type={'Small'}
                            isEnabled={true}
                            isLoading={false}
                        >
                            { linkContact.title }
                        </NavigateButton>
                    </Link>
                </div>
                <div className={'MainHeaderLogout'}>
                    <Button
                        type={'Logout'}
                        isEnabled={true}
                        isLoading={false}
                        onClick={props.performSignOut}
                    >
                        Выйти
                    </Button>
                </div>
            </div>
        </div>
    )
}

const renderNavigation = (props: IProps) => {
    return (
        <div className={'MainNavigationContainer'}>
            <div className={'MainNavigationListContainer'}>
                <List
                    type={'NavigationList'}
                    dataList={pageLinkList}
                />
            </div>
        </div>
    )
}

const renderSettings = (props: IProps) => {
    return (
        <div></div>
    )
}

const Content = (props: IProps) => {
    return (
        <div className={'SettingsContainer'}>
            { renderHeader(props) }

            <TitleComposite
                type={'Default'}
                title={'Настройки'}
            />

            <div className={'MainContentContainer'}>
                <div className={'SettcingsContent'}>
                    { renderSettings(props) }
                </div>

                { renderNavigation(props) }
            </div>
        </div>
    )
}

class ContainerSettings extends React.PureComponent<IProps> {
    setIntervalIndex: number | undefined
    isDev: boolean = Config.getIsDevelopmentMode()

    componentDidMount() {
        this.props.performContainerInit()

        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' componentDidMount')
    }

    componentDidUpdate() {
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

export default connect(mapStateToProps, mapDispatchToProps)(ContainerSettings)
