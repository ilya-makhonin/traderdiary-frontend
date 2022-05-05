/**
 * Container of Main.
 *
 * @author Makhonin I.V.
 */

import React from 'react'
import { connect } from 'react-redux'
import { Link } from 'react-router-dom'

import {

    Button,
    List,
    NavigateButton,
    Icon,
    Text,

    Config,
    GlobalUtil,

} from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import {
    linkContact,
    linkArchive,
    linkFaq,
    mainPageLinkList,
} from '../../modules/Routes'

import { getImageSrcFromBlob } from '../../common/Util'

import './ViewMainStyles.css'

import {
    mapStateToProps,
    mapDispatchToProps,

    IProps,
} from './MainConnection'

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

const renderBillList = (props: IProps) => {
    return (
        <div className={'MainBillListContainer'}>
            <div className={'MainBillListTitle'}>
                <Text
                    type={'Roboto'}
                    sizeType={'H1'}
                    weightType={'Medium'}
                    whiteSpace={'Normal'}
                    color={'Denim'}
                >
                    Счета
                </Text>
                <div className={'MainBillListAddBill'}>
                    <Button
                        type={'Icon'}
                        isEnabled={true}
                        isLoading={false}
                        onClick={() => null}
                    >
                        <Icon
                            type={'BluePlus'}
                            size={'Logout'}
                        />
                    </Button>
                </div>
            </div>
            <div>
                {
                    props.main.data && props.main.data.billList.length
                        ? <List
                            type={'NavigationList'}
                            dataList={
                                props.main.data.billList.map((item: Models.IMainBillItem): Models.ILinkItem => ({
                                    title: item.title,
                                    path: 'bill/' + item.id,
                                }))
                            }
                        />
                        : null
                }
            </div>
        </div>
    )
}

const renderGoal = (props: IProps) => {
    if (props.inputMainGoalEdit) {
        return null
    }

    return (
        <div
            className={'MainGoalContainer'}
            onClick={() => props.performInputMainGoalEditOn()}
        >
            <div className={'MainGoalTitleContainer'}>
                <div className={'MainGoalTitle'}>
                    <Text
                        type={'Roboto'}
                        sizeType={'XXLarge'}
                        weightType={'Regular'}
                        whiteSpace={'Normal'}
                        color={'Black'}
                        align={'Center'}
                    >
                        Главная цель
                    </Text>
                </div>
                <div className={'MainGoalDescription'}>
                    <Text
                        type={'Roboto'}
                        sizeType={'H1'}
                        weightType={'Regular'}
                        whiteSpace={'Normal'}
                        color={'Black'}
                        align={'Center'}
                    >
                        { props.inputMainGoal }
                    </Text>
                </div>
            </div>
            {
                props.inputMainImage
                    ? <img
                        className={'MainGoalIcon'}
                        src={
                            typeof props.inputMainImage !== 'string'
                                ? getImageSrcFromBlob(props.inputMainImage, '*')
                                : props.inputMainImage
                        }
                    />
                    : null
            }
        </div>
    )
}

const renderNavigation = (props: IProps) => {
    return (
        <div className={'MainNavigationContainer'}>
            <div className={'MainNavigationListContainer'}>
                <List
                    type={'NavigationList'}
                    dataList={mainPageLinkList}
                />
            </div>
        </div>
    )
}

const renderFooter = (props: IProps) => {
    return (
        <div className={'MainFooterContainer'}>
            <div className={'MainFooterArchive'}>
                <Link to={linkArchive.path}>
                    <NavigateButton
                        type={'Big'}
                        isEnabled={true}
                        isLoading={false}
                    >
                        { linkArchive.title }
                    </NavigateButton>
                </Link>
            </div>
            <div className={'MainFooterFaq'}>
                <Link to={linkFaq.path}>
                    <NavigateButton
                        type={'Big'}
                        isEnabled={true}
                        isLoading={false}
                    >
                        { linkFaq.title }
                    </NavigateButton>
                </Link>
            </div>
        </div>
    )
}

const Content = (props: IProps) => {
    return (
        <div className={'MainContainer'}>

            { renderHeader(props) }

            <div className={'MainContentContainer'}>
                { renderBillList(props) }

                { renderGoal(props) }

                { renderNavigation(props) }
            </div>

            { renderFooter(props) }

        </div>
    )
}

class ContainerMain extends React.PureComponent<IProps> {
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

export default connect(mapStateToProps, mapDispatchToProps)(ContainerMain)
