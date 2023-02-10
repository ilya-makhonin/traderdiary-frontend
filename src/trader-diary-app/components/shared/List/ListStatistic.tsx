import React from 'react'

import {
    NavigateButton,
} from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import ListStyles from './ListStyles'

const renderDefault = (props: Models.IListStatisticProps): React.ReactElement<Models.IListStatisticProps> => {
    if (!props.dataList) {
        return <div />
    }

    const classes = ListStyles()

    return (
        <div className={classes.statisticContainer}>
            {
                props.dataList.map((value: Models.IListStatisticItem, index: number) => {
                    const strData = JSON.stringify(value)

                    return (
                        <div
                            className={classes.statisticItem}
                            key={`List-SectionItem-${strData}-${index}`}
                            onClick={() => props.onChange(value.value)}
                        >
                            <NavigateButton
                                type={'Default'}
                                isEnabled={true}
                                isLoading={false}
                                isSelected={value.value === props.inputMode}
                                key={`List-SectionItem-NavigateButton-${strData}-${index}`}
                            >
                                { value.title }
                            </NavigateButton>
                        </div>
                    )
                })
            }
        </div>
    )
}

const ListStatistic: React.FunctionComponent<Models.IListStatisticProps> = (props: Models.IListStatisticProps): React.ReactElement<Models.IListStatisticProps> => {
    switch (props.type) {
        case 'Default':
            return renderDefault(props)
        default:
            return renderDefault(props)
    }
}

export default ListStatistic
