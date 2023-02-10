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
    Input,
    Text,
    Uploader,

    Config,
    GlobalUtil,

} from 'trader-diary-app'

import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

import {
    linkContact,
    linkArchive,
    linkFaq,
    mainPageLinkList,
} from '../../modules/Routes'

import './ViewMainStyles.css'

import {
    mapStateToProps,
    mapDispatchToProps,

    IProps,
} from './MainConnection'

import { getImageSrcFromBlob } from '../../common/Util'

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
                {
                    props.billList.data && props.billList.data.data.length < 10
                        ? <div className={'MainBillListAddBill'}>
                            <Button
                                type={'Icon'}
                                isEnabled={true}
                                isLoading={props.billList.phase === 'InProgress'}
                                onClick={() => props.inputNewBill
                                    ? props.performInputNewBillOff()
                                    : props.performInputNewBillOn()
                                }
                            >
                                <Icon
                                    type={
                                        props.inputNewBill
                                            ? 'AccountVerifier'
                                            : 'BluePlus'
                                    }
                                    size={'Logout'}
                                />
                            </Button>
                        </div>
                        : null
                }
            </div>
            {
                props.inputNewBill && props.billList.data && props.billList.data.data.length < 10
                    ? <div className={'MainBillListInput'}>
                        <Input
                            type={'MainGoal'}
                            value={props.inputNewBillName}
                            placeholder={''}
                            label={''}
                            onChange={(value: string) => props.performInputNewBillName(value)}
                            isError={false}
                            checkError={(isError: boolean) => null}
                            onClickEnter={() => props.performInputNewBillOff()}
                        />
                    </div>
                    : null
            }
            <div className={'MainBillList'}>
                {
                    props.billList.phase === 'Success' && props.billList.data
                        ? <List
                            type={'NavigationList'}
                            dataList={
                                props.billList.data.data.map((item: Service.IMainBillItem): Models.ILinkItem => ({
                                    title: item.title,
                                    path: 'bill/' + item.id,
                                }))
                            }
                            isEdited={true}
                            isDeleted={true}
                            onGetData={(value: Models.IBillNameEdit) => props.performInputBillNameEdit(value)}
                            onDeleteData={(value: string) => props.performInputBillDelete(value)}
                        />
                        : null
                }
            </div>
        </div>
    )
}

const renderGoal = (props: IProps) => {
    return (
        <div className={'MainGoalContainer'} >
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
                    <div className={'MainGoalTitleButton'}>
                        <Button
                            type={'RoundIcon'}
                            isEnabled={!!(props.inputMainGoal && props.inputMainGoal.length > 0)}
                            isLoading={false}
                            onClick={() => {
                                if (props.inputMainGoalEdit) {
                                    props.performInputMainGoalEditOff()
                                } else {
                                    props.performInputMainGoalEditOn()
                                }
                            }}
                        >
                            <Icon
                                type={
                                    props.inputMainGoalEdit
                                        ? 'AccountVerifier'
                                        : 'Editing'
                                }
                                size={'Regular'}
                            />
                        </Button>
                    </div>
                </div>
                <div className={'MainGoalDescription'}>
                    {
                        props.inputMainGoalEdit
                            ? <Input
                                type={'MainGoal'}
                                value={props.inputMainGoal || ''}
                                placeholder={''}
                                label={''}
                                onChange={(value: string) => props.performInputMainGoal(value)}
                                isError={false}
                                checkError={(isError: boolean) => null}
                            />
                            : <Text
                                type={'Roboto'}
                                sizeType={'H1'}
                                weightType={'Regular'}
                                whiteSpace={'Normal'}
                                color={'Black'}
                                align={'Center'}
                            >
                                {
                                    props.primaryTarget.data
                                        ? props.primaryTarget.data.title
                                        : ''
                                }
                            </Text>
                    }
                </div>
            </div>
            <div className={'MainGoalIconContainer'}>
                {
                    props.primaryTarget.phase === 'Success' && props.primaryTarget.data
                        ? <img
                            className={'MainGoalIcon'}
                            style={{
                                opacity: props.inputMainGoalEdit
                                    ? 0.3
                                    : 1,
                            }}
                            src={
                                props.inputMainImage
                                    ? getImageSrcFromBlob(
                                        props.inputMainImage,
                                        props.inputMainImage.name.split('.')[1],
                                    )
                                    : props.primaryTarget.data.imageUrl
                            }
                        />
                        : null
                }
                {
                    props.inputMainGoalEdit
                        ? <div className={'MainGoalIconUploader'}>
                            <Uploader
                                type={'OneFile'}
                                onSubmit={(file: File[]) => {
                                    if (file.length > 0) {
                                        props.performInputMainImage(file[0])
                                    } else {
                                        props.performInputMainImage(null)
                                    }
                                }}
                            />
                        </div>
                        : null
                }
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
        if (this.props.primaryTarget.phase === 'Never' || this.props.billList.phase === 'Never') {
            this.props.performContainerInit()
        }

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
