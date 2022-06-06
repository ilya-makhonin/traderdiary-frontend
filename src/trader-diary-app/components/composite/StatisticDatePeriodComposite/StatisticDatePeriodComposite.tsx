import React from 'react'

import {
    Button,

    DatepickerPeriod,
} from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import StatisticDatePeriodCompositeStyles from './StatisticDatePeriodCompositeStyles'

const StatisticDatePeriodComposite: React.FunctionComponent<Models.IStatisticDatePeriodCompositeProps> =
(props: Models.IStatisticDatePeriodCompositeProps): React.ReactElement<Models.IStatisticDatePeriodCompositeProps> => {
    const classes = StatisticDatePeriodCompositeStyles()

    return (
        <div className={classes.container}>
            <DatepickerPeriod
                type={'WithCalendar'}
                startDate={props.startDate}
                endDate={props.endDate}
                isEnabled={true}
                onChangeStartDate={(newDate: Date) => props.onChangeStartDate(newDate)}
                onChangeEndDate={(newDate: Date) => props.onChangeEndDate(newDate)}
            />
            <div className={classes.buttonRow}>
                <Button
                    type={'SmallLight'}
                    isEnabled={true}
                    isLoading={false}
                    onClick={() => props.onClickClose()}
                >
                    Отмена
                </Button>
                <Button
                    type={'SmallLink'}
                    isEnabled={true}
                    isLoading={false}
                    onClick={() => props.onClickConfirm()}
                >
                    Применить
                </Button>
            </div>
        </div>
    )
}

export default StatisticDatePeriodComposite
