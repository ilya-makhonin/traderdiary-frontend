import React from 'react'

import Dropzone from 'react-dropzone-uploader'

import {
    IFileWithMeta,
    StatusValue,
    IUploadParams,
} from 'react-dropzone-uploader'

import { Models } from 'trader-diary-models'

import { getAcceptTypeListByType } from '../../../common/Util'

import 'react-dropzone-uploader/dist/styles.css'

const Uploader = (props: Models.IUploaderProps) => {
    const getUploadParams = (file: IFileWithMeta): IUploadParams | Promise<IUploadParams> => {
        // FIXME - correct return
        return { url: 'https://httpbin.org/post' }
    }

    const handleChangeStatus = (file: IFileWithMeta, status: StatusValue, allFiles: IFileWithMeta[]): void => {
        // console.log(file)
    }

    const handleSubmit = (successFiles: IFileWithMeta[], allFiles: IFileWithMeta[]): void => {
        let formData = new FormData()

        successFiles.forEach((value: IFileWithMeta): void => {
            formData.append(value.file.name, value.file)
        })

        props.onSubmit(formData)

        allFiles.forEach((f: IFileWithMeta) => f.remove())
    }

    return (
        <Dropzone
            getUploadParams={getUploadParams}
            onChangeStatus={handleChangeStatus}
            onSubmit={handleSubmit}
            accept={getAcceptTypeListByType(props.acceptList)}
        />
    )
}

export default Uploader
