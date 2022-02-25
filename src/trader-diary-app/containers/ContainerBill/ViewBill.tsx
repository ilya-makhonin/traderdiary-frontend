/**
 * Container of Bill.
 *
 * @author Makhonin I.V.
 */

import React from 'react'
import { connect } from 'react-redux'
import { useParams } from 'react-router-dom'

import {

    TitleComposite,

    Config,
    GlobalUtil,

} from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import { Bill } from '../../components/shared/Table'

import { mainData, IMainBillItem } from '../../mock/DataMock'

import './ViewBillStyles.css'

import {
    mapStateToProps,
    mapDispatchToProps,

    IProps,
} from './BillConnection'

const Content = (props: IProps) => {
    const params = useParams<string>()
    const billItem: IMainBillItem | undefined = mainData.billList.find((value: IMainBillItem) => value.id === params.billid)

    return (
        <div className={'BillContainer'}>
            <TitleComposite
                type={'Default'}
                title={billItem ? billItem.title : ''}
            />
            <div className={'BillTableContainer'}>
                <Bill
                    type={'Default'}
                    dataList={props.bill.data ? props.bill.data.data : []}
                />
            </div>
        </div>
    )
}

class ContainerBill extends React.PureComponent<IProps> {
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

export default connect(mapStateToProps, mapDispatchToProps)(ContainerBill)
