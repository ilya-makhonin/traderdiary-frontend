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
                    dataList={props.noteTotalData ? props.noteTotalData.data : []}
                    isDataLoading={props.noteList.phase === 'InProgress'}
                    onChange={(newData: Type.NewRowData) => props.performInputNoteRow(newData)}
                    onNewRowChange={(data: Type.NewNewRowData) => props.performInputNewNoteRow(data)}
                    onFileLoad={(rowId: string, fileList: File[]) => null}
                    onGetFile={(fileId: string) => props.callGetFile(fileId)}
                    onFileDelete={(rowId: string, fileId: string) => props.callDeleteFileDelete(rowId, fileId)}
                    getNewData={() => props.callGetNoteList()}
                />
            </div>
        </div>
    )
}

class ContainerNote extends React.PureComponent<IProps> {
    setIntervalIndex: number | undefined
    isDev: boolean = Config.getIsDevelopmentMode()

    componentDidMount() {
        if (this.props.noteList.phase === 'Never') {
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

export default connect(mapStateToProps, mapDispatchToProps)(ContainerNote)
