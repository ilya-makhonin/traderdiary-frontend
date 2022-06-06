import React from 'react'

import { GlobalUtil } from 'trader-diary-app'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import ModalStyles from './ModalStyles'

const getStylesByType = (type: Enums.ModalType): string => {
    const classes = ModalStyles()

    switch (type) {
        case 'Default':
            return classes.default
        case 'Glass':
            return classes.glass
        case 'Dark':
            return classes.dark
        default:
            return classes.default
    }
}

const Modal: React.FunctionComponent<Models.IModalProps> = (props: Models.IModalProps): React.ReactElement<Models.IModalProps> => {
    if (
        props.type !== 'Default' &&
        props.type !== 'Glass' &&
        props.type !== 'Dark'
    ) {
        return <div />
    }

    const classes = ModalStyles()

    return (
        <div
            className={
                GlobalUtil.classNames(
                    classes.container,
                    props.isVisible
                        ? classes.containerVisible
                        : classes.containerInvisible,
                    getStylesByType(props.type),
                )
            }
            onClick={(event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
                if (props.onClickLayout && event.target === event.currentTarget) {
                    props.onClickLayout()
                }
            }}
        >
            { props.children }
        </div>
    )
}

export default Modal
