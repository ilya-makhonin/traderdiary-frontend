/**
 * Container of Note.
 *
 * @author Makhonin I.V.
 */

import React from 'react'
import { connect } from 'react-redux'

import {

    Loader,

    TitleComposite,

    Config,
    GlobalUtil,

} from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import { Note, Type } from '../../components/shared/Table'

import './ViewNoteStyles.css'

import {
    mapStateToProps,
    mapDispatchToProps,

    IProps,
} from './NoteConnection'

const Content = (props: IProps) => {
    return (
        <div className={'NoteContainer'}>
            <TitleComposite
                type={'Default'}
                title={'Общие заметки'}
            />
            <div className={'NoteTableContainer'}>
                <Note
                    type={'Default'}
                    dataList={props.note.data ? props.note.data.data : []}
                    onChange={(newData: Type.NewRowData) => props.performInputNewRow(newData)}
                    isDataLoading={props.note.phase === 'InProgress'}
                    getNewData={() => {
                        if (
                            Config.getIsDevelopmentMode() &&
                            props.note.data &&
                            props.note.data.data.length > 100
                        ) {
                            return
                        }

                        props.callGetNote()
                    }}
                />
            </div>
        </div>
    )
}

class ContainerNote extends React.PureComponent<IProps> {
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

export default connect(mapStateToProps, mapDispatchToProps)(ContainerNote)
