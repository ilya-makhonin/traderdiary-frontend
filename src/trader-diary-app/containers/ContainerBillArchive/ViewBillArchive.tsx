/**
 * Container of BillArchive.
 *
 * @author Makhonin I.V.
 */

import React from 'react'
import { connect } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'

import {

    Button,
    Modal,

    ArchiveComposite,
    ModalComposite,
    TitleComposite,

    Config,
    GlobalUtil,

} from 'trader-diary-app'

import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'

import {
    AverageArchive,
    BillArchive,
    Type,
} from '../../components/shared/Table'

import {
    mainData,
    IMainBillItem,
} from '../../mock/DataMock'

import moment from 'moment'

import './ViewBillArchiveStyles.css'

import {
    mapStateToProps,
    mapDispatchToProps,

    IProps,
} from './BillArchiveConnection'

const BillTable = (props: IProps) => {
    const navigate = useNavigate()

    return (
        <div className={'BillArchiveBill'}>
            <div className={'BillArchiveBillButton'}>
                <Button
                    type={'Default'}
                    isEnabled={true}
                    isLoading={false}
                    onClick={() => navigate(-1)}
                    color={'Red'}
                >
                    Назад
                </Button>
            </div>
            <div className={'BillArchiveTableContainer'}>
                <BillArchive
                    type={'Default'}
                    dataList={props.archiveItem.data ? props.archiveItem.data.positionList : []}
                    isDataLoading={props.archiveItem.phase === 'InProgress'}
                    onGetExchange={(exchangeList: Type.BillArchiveDataExchangeItem[] | null) => props.performInputModalExchange(exchangeList)}
                />
            </div>
            <Modal
                type={'Glass'}
                isVisible={props.inputModalExchange !== null}
                onClickLayout={() => props.performInputModalExchange(null)}
            >
                <AverageArchive
                    type={'Default'}
                    dataList={props.inputModalExchange ? props.inputModalExchange : []}
                    isDataLoading={!props.inputModalExchange}
                />
            </Modal>
        </div>
    )
}

const BillList = (props: IProps) => {
    if (!props.archiveList.data || !props.archiveList.data.data) {
        return null
    }

    return (
        <ArchiveComposite
            type={'Default'}
            dataList={props.archiveList.data.data.map((value: Service.IArchiveListResponseItem): Models.IArchiveCompositeDataItem => {
                return {
                    billId: value.id,
                    date: value.date,
                    title: value.title,
                    path: '/archive/' + value.id,
                    period: {
                        start: value.startDate,
                        end: value.endDate,
                    },
                }
            })}
            onArciveBill={(billId: string) => props.performInputArchiveBillId(billId)}
        />
    )
}

const Content = (props: IProps) => {
    const params = useParams<string>()
    const billItem: IMainBillItem | undefined = mainData.billList.find((value: IMainBillItem) => value.id === params.billid)
    const modalData: IMainBillItem | undefined = mainData.billList.find((value: IMainBillItem) => value.id === props.inputArchiveBillId)

    return (
        <div className={'BillArchiveContainer'}>
            <div className={'BillArchiveTableRouteContainer'}>
                <TitleComposite
                    type={'Default'}
                    title={billItem ? billItem.title : 'Архив сделок'}
                    description={
                        billItem
                            ? `${moment(new Date()).format('DD.MM.YYYY')} - ${moment(new Date()).format('DD.MM.YYYY')}`
                            : undefined
                    }
                />
                <div className={'BillArchiveTableContainer'}>
                    {
                        params.billid
                            ? <BillTable {...props} />
                            : <BillList {...props} />
                    }
                </div>
            </div>
            <Modal
                type={'Glass'}
                isVisible={props.inputModalDeleteBill}
                onClickLayout={() => props.performInputModalDeleteBillOff()}
            >
                <ModalComposite
                    type={'Default'}
                    title={`Архив “${modalData ? modalData.title : ''}” (02.10.2021 - 02.12.2021) будет удалён. Восстановить его будет невозможно`}
                    buttonTitle={'Удалить архив безвозвратно'}
                    onClose={() => props.performInputModalDeleteBillOff()}
                    onClick={() => null}
                />
            </Modal>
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
