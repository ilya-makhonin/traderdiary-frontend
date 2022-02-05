import React from 'react'

import Dropzone from 'react-dropzone-uploader'

import {
    IFileWithMeta,
    StatusValue,
    IUploadParams,
} from 'react-dropzone-uploader'

import {
    Icon,
    Text,
} from 'trader-diary-app'
import { Models } from 'trader-diary-models'

import { getAcceptTypeListByType } from '../../../common/Util'

import UploaderStyles from './UploaderStyles'

import 'react-dropzone-uploader/dist/styles.css'

const isFixParam = false
const isChangeParam = false

const getUploadParams = (file: IFileWithMeta): IUploadParams | Promise<IUploadParams> => {
    // FIXME - correct return
    return { url: 'https://httpbin.org/post' }
}

const handleChangeStatus = (file: IFileWithMeta, status: StatusValue, allFiles: IFileWithMeta[]): void => {
    // console.log(file)
}

const renderInputLabelDefault = (inputLabelStyle: string) => {
    const classes = UploaderStyles()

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

const renderInputLabelTitle = () => {
    const classes = UploaderStyles()

    return (
        <div className={classes.inputLabelTable}>
            <Text
                type={'Roboto'}
                sizeType={'Caption'}
                weightType={'Light'}
                whiteSpace={'PreWrap'}
                color={'Daintree'}
                align={'Center'}
            >
                {'Загрузите файлы простым переносом\nили по кнопке ниже'}
            </Text>
            <div className={classes.inputLabelTableButton}>
                <Icon
                    type={'BlueClip'}
                    size={'XXSmall'}
                />
                <div className={classes.inputLabelTableButtonText}>
                    <Text
                        type={'Roboto'}
                        sizeType={'Caption'}
                        weightType={'Light'}
                        whiteSpace={'Normal'}
                        color={'Denim'}
                        align={'Center'}
                    >
                        Загрузить файл
                    </Text>
                </div>
            </div>
        </div>
    )
}

const renderDefault = (props: Models.IUploaderProps): React.ReactElement<Models.IUploaderProps> => {
    const classes = UploaderStyles()

    const handleSubmit = (successFiles: IFileWithMeta[], allFiles: IFileWithMeta[]): void => {
        let formData = new FormData()

        successFiles.forEach((value: IFileWithMeta): void => {
            formData.append(value.file.name, value.file)
        })

        allFiles.forEach((f: IFileWithMeta) => f.remove())

        props.onSubmit(formData)
    }

    return (
        <div className={classes.containerDefault}>
            <Dropzone
                getUploadParams={isFixParam ? getUploadParams : undefined}
                onChangeStatus={isChangeParam ? handleChangeStatus : undefined}
                onSubmit={handleSubmit}
                accept={getAcceptTypeListByType(props.acceptList)}
                inputContent={renderInputLabelDefault(classes.inputLabelDefault)}
                classNames={{
                    dropzone: `dzu-dropzone ${classes.dropzone}`,
                }}
            />
        </div>
    )
}

const renderTable = (props: Models.IUploaderProps): React.ReactElement<Models.IUploaderProps> => {
    const classes = UploaderStyles()

    const handleSubmit = (successFiles: IFileWithMeta[], allFiles: IFileWithMeta[]): void => {
        let formData = new FormData()

        successFiles.forEach((value: IFileWithMeta): void => {
            formData.append(value.file.name, value.file)
        })

        allFiles.forEach((f: IFileWithMeta) => f.remove())

        props.onSubmit(formData)
    }

    return (
        <div className={classes.containerTable}>
            <Dropzone
                getUploadParams={isFixParam ? getUploadParams : undefined}
                onChangeStatus={isChangeParam ? handleChangeStatus : undefined}
                onSubmit={handleSubmit}
                accept={getAcceptTypeListByType(props.acceptList)}
                inputContent={renderInputLabelTitle()}
                classNames={{
                    dropzone: `dzu-dropzone ${classes.dropzone}`,
                }}
            />
        </div>
    )
}

const Uploader: React.FunctionComponent<Models.IUploaderProps> = (props: Models.IUploaderProps): React.ReactElement<Models.IUploaderProps> => {
    switch (props.type) {
        case 'Default':
            return renderDefault(props)
        case 'Table':
            return renderTable(props)
        default:
            return renderDefault(props)
    }
}

export default Uploader
