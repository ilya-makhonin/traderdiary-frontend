import React from 'react'

import {
    Button,
    Icon,
    Text,
} from 'trader-diary-app'

import { FileListProps, FileItem } from '../../type'

import FileListStyles from './FileListStyles'

export const FileList: React.FunctionComponent<FileListProps> = (props: FileListProps): React.ReactElement<FileListProps> => {
    const classes = FileListStyles()

    if (!props.fileList) {
        return <div/>
    }

    return (
        <div className={classes.container}>
            <div className={classes.fileList}>
                {
                    props.fileList.map((value: FileItem, index: number, array: FileItem[]) => {
                        return (
                            <div
                                className={classes.fileItem}
                                style={{
                                    marginBottom: index === array.length - 1
                                        ? 0
                                        : undefined,
                                }}
                                key={JSON.stringify(value)}
                            >
                                <Icon
                                    type={'FileIcon'}
                                    size={'ExtraSmall'}
                                />
                                <div
                                    className={classes.fileName}
                                    onClick={() => {
                                        if (value.id && props.onGetFile) {
                                            props.onGetFile(value.id)
                                        }
                                    }}
                                >
                                    <Text
                                        type={'Roboto'}
                                        sizeType={'SubTitle'}
                                        weightType={'Regular'}
                                        whiteSpace={'Normal'}
                                        color={'Black'}
                                    >{
                                        value.name
                                    }</Text>
                                </div>
                                <div className={classes.fileDelite}>
                                    <Button
                                        type={'Icon'}
                                        isEnabled={true}
                                        isLoading={false}
                                        onClick={() => props.onDelite(value.id)}
                                    >
                                        <Icon
                                            type={'Trash'}
                                            size={'ExtraSmall'}
                                        />
                                    </Button>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
            {
                props.fileList.length < 4
                    ? <Button
                        type={'Icon'}
                        isEnabled={true}
                        isLoading={false}
                        onClick={props.onLoad}
                    >
                        <Icon
                            type={'BlueClip'}
                            size={'Small'}
                        />
                    </Button>
                    : null
            }
        </div>
    )
}
