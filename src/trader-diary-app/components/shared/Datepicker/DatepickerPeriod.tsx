import React from 'react'
import DatePicker from 'react-datepicker'

import ru from 'date-fns/locale/ru'

import { Models } from 'trader-diary-models'

import DatepickerStyles from './DatepickerStyles'

import 'react-datepicker/dist/react-datepicker.css'

const renderDefault = (props: Models.IDatepickerPeriodProps): React.ReactElement<Models.IDatepickerPeriodProps> => {
    const classes = DatepickerStyles()

    return (
        <div className={`${classes.container} ${classes.periodContainer}`}>
            <div className={classes.periodWrapper}>
                <DatePicker
                    selected={props.startDate}
                    onChange={(date: Date | null) => props.onChangeStartDate(date ? date : new Date())}
                    locale={ru}
                    dateFormat={'dd.MM.yyyy'}
                    minDate={props.endDate}
                    disabled={!props.isEnabled}
                    className={classes.period}
                    placeholderText={'ДД.ММ.ГГГГ'}
                />
            </div>
            <div className={classes.periodWrapper}>
                <DatePicker
                    selected={props.endDate}
                    onChange={(date: Date | null) => props.onChangeEndDate(date ? date : new Date())}
                    locale={ru}
                    dateFormat={'dd.MM.yyyy'}
                    disabled={!props.isEnabled || !props.startDate}
                    minDate={props.startDate}
                    className={classes.period}
                    placeholderText={'ДД.ММ.ГГГГ'}
                />
            </div>
        </div>
    )
}

const Datepicker: React.FunctionComponent<Models.IDatepickerPeriodProps> =
(props: Models.IDatepickerPeriodProps): React.ReactElement<Models.IDatepickerPeriodProps> => {
    switch (props.type) {
        case 'Default':
            return renderDefault(props)
        default:
            return renderDefault(props)
    }
}

export default Datepicker
