import React from 'react'
import DatePicker, {
    ReactDatePickerCustomHeaderProps
} from 'react-datepicker'

import moment from 'moment'
import ru from 'date-fns/locale/ru'

import { 
    Button,
    Icon,
    Text,
} from 'trader-diary-app'

import { InputDateProps } from '../../type'

import InputDateStyles from './InputDateStyles'

import 'react-datepicker/dist/react-datepicker.css'

moment.locale('ru')

const renderCustomCalendarHeader = (params: ReactDatePickerCustomHeaderProps, classes: any) => {
    const headerTitle: string = moment(params.date).format('MMM YYYY')

    return (
        <div className={classes.headerCalendar}>
            <div className={classes.headerCalendarButton}>
                <Button
                    type={'Icon'}
                    isEnabled={true}
                    isLoading={false}
                    onClick={() => params.decreaseMonth()}
                    color={'Red'}
                >
                    <Icon
                        type={'ArrowLeft'}
                        size={'Regular'}
                    />
                </Button>
            </div>
            <div>
                <Text
                    type={'Roboto'}
                    sizeType={'Caption'}
                    weightType={'Regular'}
                    whiteSpace={'Normal'}
                    color={'Black'}
                >
                    { headerTitle.charAt(0).toUpperCase() + headerTitle.slice(1) }
                </Text>
            </div>
            <div className={classes.headerCalendarButton}>
                <Button
                    type={'Icon'}
                    isEnabled={true}
                    isLoading={false}
                    onClick={() => params.increaseMonth()}
                    color={'Red'}
                >
                    <Icon
                        type={'ArrowRight'}
                        size={'Regular'}
                    />
                </Button>
            </div>
        </div>
    )
}

export const InputDate: React.FunctionComponent<InputDateProps> =
(props: InputDateProps): React.ReactElement<InputDateProps> => {
    const classes = InputDateStyles()

    return (
        <div className={classes.periodWrapper}>
            <DatePicker
                key={props.selectedDate?.toString()}
                selected={props.selectedDate}
                onChange={(date: Date | null) => props.onChange(date)}
                locale={ru}
                dateFormat={'dd.MM.yyyy'}
                disabled={!props.isEnabled}
                className={classes.period}
                placeholderText={'ДД.ММ.ГГГГ'}
                showPopperArrow={false}
                popperPlacement={'bottom'}
                renderCustomHeader={(params: ReactDatePickerCustomHeaderProps) => {
                    return renderCustomCalendarHeader(params, classes)
                }}
            />
        </div>
    )
}
