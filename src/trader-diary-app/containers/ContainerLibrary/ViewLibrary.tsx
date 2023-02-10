/**
 * Container of Library.
 *
 * @author Makhonin I.V.
 */

import React from 'react'
import { connect } from 'react-redux'

import {

    TitleComposite,

    Config,
    GlobalUtil,

} from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import { Library, Type } from '../../components/shared/Table'

import './ViewLibraryStyles.css'

import {
    mapStateToProps,
    mapDispatchToProps,

    IProps,
} from './LibraryConnection'

const Content = (props: IProps) => {
    return (
        <div className={'LibraryContainer'}>
            <TitleComposite
                type={'Default'}
                title={'Моя библиотека'}
            />
            <div className={'LibraryTableContainer'}>
                <Library
                    type={'Default'}
                    dataList={props.libraryTotalData ? props.libraryTotalData.data : []}
                    isDataLoading={props.libraryList.phase === 'InProgress'}
                    onChange={(data: Type.LibraryRowData) => props.performInputLibraryRow({
                        id: data.id,
                        author: data.author,
                        title: data.book,
                        isRead: data.isRead,
                        isNewRow: data.isNewRow,
                        isDeleteRow: data.isDeleteRow,
                    })}
                    getNewData={() => props.callGetLibraryList()}
                />
            </div>
        </div>
    )
}

class ContainerLibrary extends React.PureComponent<IProps> {
    setIntervalIndex: number | undefined
    isDev: boolean = Config.getIsDevelopmentMode()

    componentDidMount() {
        if (this.props.libraryList.phase === 'Never') {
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

export default connect(mapStateToProps, mapDispatchToProps)(ContainerLibrary)
