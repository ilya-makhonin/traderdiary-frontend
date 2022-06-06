import React from 'react'

import {
    Button,
    Icon,
    Text,
} from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import ModalCompositeStyles from './ModalCompositeStyles'

const ModalComposite: React.FunctionComponent<Models.IModalCompositeProps> = (props: Models.IModalCompositeProps): React.ReactElement<Models.IModalCompositeProps> => {
    if (props.type !== 'Default') {
        return <div />
    }

    const classes = ModalCompositeStyles()

    return (
        <div className={classes.container}>
            <div className={classes.buttonClose}>
                <Button
                    type={'RoundIcon'}
                    isEnabled={true}
                    isLoading={false}
                    onClick={() => props.onClose()}
                >
                    <Icon
                        type={'Close'}
                        size={'Regular'}
                    />
                </Button>
            </div>
            <div className={classes.title}>
                <Text
                    type={'Roboto'}
                    sizeType={'SubTitle'}
                    weightType={'Regular'}
                    whiteSpace={'Normal'}
                    color={'Black'}
                >
                    { props.title }
                </Text>
            </div>
            <div className={classes.buttonConfirm}>
                <Button
                    type={'ContentWidth'}
                    isEnabled={true}
                    isLoading={false}
                    onClick={() => props.onClick()}
                    color={'Red'}
                >
                    { props.buttonTitle }
                </Button>
            </div>
        </div>
    )
}

export default ModalComposite
