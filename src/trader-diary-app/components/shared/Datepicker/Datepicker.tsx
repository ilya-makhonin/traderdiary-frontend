import React from 'react'
import DatePicker from 'react-datepicker'

import ru from 'date-fns/locale/ru'

import { Models } from 'trader-diary-models'

import DatepickerStyles from './DatepickerStyles'

import 'react-datepicker/dist/react-datepicker.css'

const renderDefault = (props: Models.IDatepickerProps): React.ReactElement<Models.IDatepickerProps> => {
    const classes = DatepickerStyles()

    return (
        <div className={classes.container}>
            <DatePicker
                selected={props.selectedDate}
                onChange={(date) => props.onChange(date)}
                locale={ru}
                dateFormat={'dd.MM.yyyy'}
                disabled={!props.isEnabled}
                className={classes.default}
                showPopperArrow={false}
            />
        </div>
    )
}

const renderInput = (props: Models.IDatepickerProps): React.ReactElement<Models.IDatepickerProps> => {
    // TODO - Stylization
    const classes = DatepickerStyles()

    return (
        <div className={classes.container}>
            <DatePicker
                selected={props.selectedDate}
                onChange={(date) => props.onChange(date)}
                locale={ru}
                dateFormat={'dd.MM.yyyy'}
                disabled={!props.isEnabled}
                showPopperArrow={false}
            />
        </div>
    )
}

const Datepicker: React.FunctionComponent<Models.IDatepickerProps> =
(props: Models.IDatepickerProps): React.ReactElement<Models.IDatepickerProps> => {
    switch (props.type) {
        case 'Default':
            return renderDefault(props)
        case 'Input':
            return renderInput(props)
        default:
            return renderDefault(props)
    }
}

export default Datepicker
