import React from 'react'

import { Text } from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import TitleCompositeStyles from './TitleCompositeStyles'

const TitleComposite: React.FunctionComponent<Models.ITitleCompositeProps> = (props: Models.ITitleCompositeProps): React.ReactElement<Models.ITitleCompositeProps> => {
    if (props.type !== 'Default') {
        return <div />
    }

    const classes = TitleCompositeStyles()

    return (
        <div className={classes.container}>
            <Text
                type={'Roboto'}
                sizeType={'XXLarge'}
                weightType={'Regular'}
                color={'Denim'}
                whiteSpace={'Normal'}
                align={'Center'}
            >
                { props.title }
            </Text>
        </div>
    )
}

export default TitleComposite
