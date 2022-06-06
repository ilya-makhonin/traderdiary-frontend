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
            <div className={classes.title}>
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
                {
                    props.getRightContent
                        ? <div className={classes.rightContent}>
                            { props.getRightContent() }
                        </div>
                        : null
                }
            </div>
            {
                props.description
                    ? <div className={classes.description}>
                        <Text
                            type={'Roboto'}
                            sizeType={'SubTitle'}
                            weightType={'Regular'}
                            color={'Denim'}
                            whiteSpace={'Normal'}
                            align={'Center'}
                        >
                            { props.description }
                        </Text>
                    </div>
                    : null
            }
        </div>
    )
}

export default TitleComposite
