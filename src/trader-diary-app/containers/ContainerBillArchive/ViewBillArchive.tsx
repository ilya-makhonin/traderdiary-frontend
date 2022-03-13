/**
 * Container of BillArchive.
 *
 * @author Makhonin I.V.
 */

import React from 'react'
import { connect } from 'react-redux'
import { Link, useParams } from 'react-router-dom'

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

import { Bill } from '../../components/shared/Table'

import {
    mainData,
    IMainBillItem,
} from '../../mock/DataMock'

import {
    linkContact,
    linkBillArchive,
} from '../../modules/Routes'

import './ViewBillArchiveStyles.css'

import {
    mapStateToProps,
    mapDispatchToProps,

    IProps,
} from './BillArchiveConnection'

const renderHeader = (props: IProps) => {
    return (
        <div className={'BillArchiveHeaderContainer'}>
            <div className={'BillArchiveHeaderLogo'}>
                <Icon
                    type={'BlueLogo'}
                    size={'Logo'}
                />
            </div>
            <div className={'BillArchiveHeaderControl'}>
                <div className={'BillArchiveHeaderContact'}>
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
            </div>
        </div>
    )
}

const BillTable = (props: IProps) => {
    const params = useParams<string>()
    const billItem: IMainBillItem | undefined = mainData.billList.find((value: IMainBillItem) => value.id === params.billid)

    return (
        <div className={'BillArchiveTableRouteContainer'}>
            <TitleComposite
                type={'Default'}
                title={billItem ? billItem.title : ''}
            />
            <div className={'BillArchiveTableContainer'}>
                <Bill
                    type={'Default'}
                    dataList={props.bill.data ? props.bill.data.data : []}
                />
            </div>
        </div>
    )
}

const BillList = (props: IProps) => {
    return (
        <List
            type={'NavigationList'}
            dataList={
                mainData.billList.map((value: IMainBillItem): Models.ILinkItem => ({
                    ...linkBillArchive(value.title),
                    path: '/archive/' + value.id,
                }))
            }
        />
    )
}

const Content = (props: IProps) => {
    const params = useParams()

    return (
        <div className={'BillArchiveContainer'}>
            { renderHeader(props) }
            {
                params.billid
                    ? <BillTable {...props} />
                    : <BillList {...props} />
            }
        </div>
    )
}

class ContainerBillArchive extends React.PureComponent<IProps> {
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

export default connect(mapStateToProps, mapDispatchToProps)(ContainerBillArchive)
