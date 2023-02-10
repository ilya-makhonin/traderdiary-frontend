/**
 * Container of Bill.
 *
 * @author Makhonin I.V.
 */

import React from 'react'
import { connect } from 'react-redux'
import { useParams } from 'react-router-dom'

import {

    Modal,

    TitleComposite,

    Config,
    GlobalUtil,

} from 'trader-diary-app'

import { Service } from 'trader-diary-service'

import {
    Average,
    Bill,
    Type,
} from '../../components/shared/Table'

import './ViewBillStyles.css'

import {
    mapStateToProps,
    mapDispatchToProps,

    IProps,
} from './BillConnection'

const Content = (props: IProps) => {
    const params = useParams<string>()
    const billItem: Service.IBillItemResponse | undefined = props.billList
        ? props.billList.find((value: Service.IBillItemResponse) => value.id === params.billid)
        : undefined

    return (
        <div className={'BillContainer'}>
            <TitleComposite
                type={'Default'}
                title={billItem ? billItem.title : ''}
            />
            <div className={'BillTableContainer'}>
                <Bill
                    type={'Default'}
                    dataList={props.positionTotalData ? props.positionTotalData.data : []}
                    isDataLoading={props.positionList.phase === 'InProgress'}
                    onChange={(data: Type.BillRowData) => props.performInputPositionRow(data)}
                    centFix={props.centFix}
                    onFileLoad={(rowId: string, fileList: File[]) => props.performInputFileListForUpload({
                        rowId: rowId,
                        fileList: fileList,
                    })}
                    onModalExchange={(rowId: string, exchangeList: Type.BillDataExchangeItem[] | null) => {
                        props.performExchangeTotalData(exchangeList)
                        props.performInputModalExchange(rowId)
                    }}
                    onGetFile={(fileId: string) => props.callGetFile(fileId)}
                    onNewRowChange={(date: Type.BillNewRowData) => props.performInputNewPositionRow(date)}
                    onFileDelete={(rowId: string, fileId: string) => props.callDeleteFileDelete(rowId, fileId)}
                    getNewData={() => props.callGetPositionList()}
                />
            </div>
            <Modal
                type={'Glass'}
                isVisible={props.inputModalExchange !== null && props.inputModal}
                onClickLayout={() => props.performInputModalOff()}
            >
                <Average
                    type={'Default'}
                    dataList={props.exchangeTotalData ? props.exchangeTotalData.data : []}
                    isDataLoading={false}
                    centFix={props.centFix}
                    onChange={(data: Type.AverageRowData) => props.performInputExchangeRow(data)}
                    onNewRowChange={(data: Type.AverageNewRowData) => props.performInputNewExchangeRow(data)}
                    key={JSON.stringify(props.inputModal)}
                />
            </Modal>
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
