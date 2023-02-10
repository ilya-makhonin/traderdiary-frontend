import React from 'react'

import Dropzone from 'react-dropzone-uploader'

import {
    IFileWithMeta,
    StatusValue,
    IUploadParams,
} from 'react-dropzone-uploader'

import {
    Button,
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

const handleChangeStatusOneFile = (
    file: IFileWithMeta,
    status: StatusValue,
    allFiles: IFileWithMeta[],
    props: Models.IUploaderProps,
) => {
    if (status === 'done') {
        props.onSubmit([ file.file ])
    }

    if (status === 'removed') {
        props.onSubmit([])
    }
}

const handleSubmit = (successFiles: IFileWithMeta[], allFiles: IFileWithMeta[], props: Models.IUploaderProps): void => {
    let result: File[] = []

    successFiles.forEach((value: IFileWithMeta): void => {
        result.push(value.file)
    })

    allFiles.forEach((item: IFileWithMeta) => item.remove())

    props.onSubmit(result)
}

const renderInputLabelDefault = (inputLabelStyle: string) => {
    return (
        <div
            className={inputLabelStyle}
            key={`renderInputLabelDefault-${Date.now()}`}
        >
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

const renderInputLabelTable = () => {
    const classes = UploaderStyles()

    return (
        <div
            className={classes.inputLabelTable}
            key={`renderInputLabelTable-${Date.now()}`}
        >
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

    return (
        <div className={classes.containerDefault}>
            <Dropzone
                getUploadParams={isFixParam ? getUploadParams : undefined}
                onChangeStatus={isChangeParam ? handleChangeStatus : undefined}
                onSubmit={(successFiles: IFileWithMeta[], allFiles: IFileWithMeta[]) => handleSubmit(
                    successFiles,
                    allFiles,
                    props,
                )}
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

    return (
        <div className={classes.containerTable}>
            {
                props.onClose
                    ? <div className={classes.closeButton}>
                        <Button
                            type={'Icon'}
                            isEnabled={true}
                            isLoading={false}
                            onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                                event.preventDefault()

                                if (props.onClose) {
                                    props.onClose()
                                }
                            }}
                        >
                            <Icon
                                type={'Close'}
                                size={'Medium'}
                            />
                        </Button>
                    </div>
                    : null
            }
            <Dropzone
                getUploadParams={isFixParam ? getUploadParams : undefined}
                onChangeStatus={isChangeParam ? handleChangeStatus : undefined}
                onSubmit={(successFiles: IFileWithMeta[], allFiles: IFileWithMeta[]) => handleSubmit(
                    successFiles,
                    allFiles,
                    props,
                )}
                accept={getAcceptTypeListByType(props.acceptList)}
                inputContent={renderInputLabelTable()}
                classNames={{
                    dropzone: `dzu-dropzone ${classes.dropzone}`,
                }}
                maxFiles={props.maxFileCount ? props.maxFileCount : 4}
            />
        </div>
    )
}

const renderOneFile = (props: Models.IUploaderProps) => {
    const classes = UploaderStyles()

    return (
        <div className={classes.containerDefault}>
            <Dropzone
                getUploadParams={isFixParam ? getUploadParams : undefined}
                onChangeStatus={(file: IFileWithMeta, status: StatusValue, allFiles: IFileWithMeta[]) => handleChangeStatusOneFile(
                    file,
                    status,
                    allFiles,
                    props,
                )}
                accept={getAcceptTypeListByType(props.acceptList)}
                inputContent={renderInputLabelDefault(classes.inputLabelDefault)}
                classNames={{
                    dropzone: `dzu-dropzone ${classes.dropzone}`,
                    preview: classes.previewOneFile,
                    previewImage: classes.previewOneFileImage,
                }}
                maxFiles={1}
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
        case 'OneFile':
            return renderOneFile(props)
        default:
            return renderDefault(props)
    }
}

export default Uploader
