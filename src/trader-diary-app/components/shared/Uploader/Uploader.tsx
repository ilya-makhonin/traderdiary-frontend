import React from 'react'

import Dropzone from 'react-dropzone-uploader'

import {
    IFileWithMeta,
    StatusValue,
    IUploadParams,
} from 'react-dropzone-uploader'

import { Text } from 'trader-diary-app'
import { Models } from 'trader-diary-models'

import { getAcceptTypeListByType } from '../../../common/Util'

import UploaderStyles from './UploaderStyles'

import 'react-dropzone-uploader/dist/styles.css'

const getUploadParams = (file: IFileWithMeta): IUploadParams | Promise<IUploadParams> => {
    // FIXME - correct return
    return { url: 'https://httpbin.org/post' }
}

const handleChangeStatus = (file: IFileWithMeta, status: StatusValue, allFiles: IFileWithMeta[]): void => {
    // console.log(file)
}

const renderInputLabel = (inputLabelStyle: string) => {
    return (
        <div className={inputLabelStyle}>
            <Text
                type={'Roboto'}
                sizeType={'Caption'}
                weightType={'Regular'}
                whiteSpace={'Normal'}
                color={'Daintree'}
                align={'Center'}
            >
                {'Перетащите файлы или '}
                <Text
                    type={'Roboto'}
                    sizeType={'Caption'}
                    weightType={'Regular'}
                    whiteSpace={'Normal'}
                    color={'Link'}
                    align={'Center'}
                >
                    загрузите
                </Text>
            </Text>
            <Text
                type={'Roboto'}
                sizeType={'Calibri'}
                weightType={'Regular'}
                whiteSpace={'Normal'}
                color={'Signature'}
                align={'Center'}
            >
                Поддерживаемые форматы: PNG, TIFF, JPG
            </Text>
        </div>
    )
}

const Uploader: React.FunctionComponent<Models.IUploaderProps> = (props: Models.IUploaderProps): React.ReactElement<Models.IUploaderProps> => {
    const classes = UploaderStyles()
    const isFixParam = false
    const isChangeParam = false

    const handleSubmit = (successFiles: IFileWithMeta[], allFiles: IFileWithMeta[]): void => {
        let formData = new FormData()

        successFiles.forEach((value: IFileWithMeta): void => {
            formData.append(value.file.name, value.file)
        })

        allFiles.forEach((f: IFileWithMeta) => f.remove())

        props.onSubmit(formData)
    }

    return (
        <div className={classes.container}>
            <Dropzone
                getUploadParams={isFixParam ? getUploadParams : undefined}
                onChangeStatus={isChangeParam ? handleChangeStatus : undefined}
                onSubmit={handleSubmit}
                accept={getAcceptTypeListByType(props.acceptList)}
                inputContent={renderInputLabel(classes.inputLabel)}
                classNames={{
                    dropzone: `dzu-dropzone ${classes.dropzone}`,
                }}
            />
        </div>
    )
}

export default Uploader
