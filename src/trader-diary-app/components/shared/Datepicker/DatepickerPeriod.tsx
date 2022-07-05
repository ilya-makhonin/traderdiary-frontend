import React from 'react'
import DatePicker, {
    CalendarContainer,
    ReactDatePicker,
    ReactDatePickerCustomHeaderProps,
} from 'react-datepicker'

import ru from 'date-fns/locale/ru'

import {
    Button,
    Icon,
    Text,
} from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import moment from 'moment'

import DatepickerStyles from './DatepickerStyles'

import 'react-datepicker/dist/react-datepicker.css'

moment.locale('ru')

interface ICalendarProps {
    children: React.ReactNode[],
}

const renderDefault = (props: Models.IDatepickerPeriodProps): React.ReactElement<Models.IDatepickerPeriodProps> => {
    const classes = DatepickerStyles()

    return (
        <div className={classes.periodContainer}>
            <div className={classes.periodWrapper}>
                <div className={classes.periodIcon}>
                    <Icon
                        type={'Calendar'}
                        size={'Small'}
                    />
                </div>
                <DatePicker
                    selected={props.startDate}
                    onChange={(date: Date | null) => props.onChangeStartDate(date ? date : new Date())}
                    locale={ru}
                    dateFormat={'dd.MM.yyyy'}
                    disabled={!props.isEnabled}
                    className={classes.period}
                    placeholderText={'ДД.ММ.ГГГГ'}
                    showPopperArrow={false}
                    renderCustomHeader={(params: ReactDatePickerCustomHeaderProps) => {
                        return renderCustomCalendarHeader(params, classes)
                    }}
                />
            </div>
            <div className={classes.periodWrapper}>
                <div className={classes.periodIcon}>
                    <Icon
                        type={'Calendar'}
                        size={'Small'}
                    />
                </div>
                <DatePicker
                    selected={props.endDate}
                    onChange={(date: Date | null) => props.onChangeEndDate(date ? date : new Date())}
                    locale={ru}
                    dateFormat={'dd.MM.yyyy'}
                    disabled={!props.isEnabled || !props.startDate}
                    minDate={props.startDate}
                    className={classes.period}
                    placeholderText={'ДД.ММ.ГГГГ'}
                    showPopperArrow={false}
                    renderCustomHeader={(params: ReactDatePickerCustomHeaderProps) => {
                        return renderCustomCalendarHeader(params, classes)
                    }}
                />
            </div>
        </div>
    )
}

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

const renderCustomCalendar = (props: ICalendarProps, classes: any) => {
    return (
        <div className={classes.periodWithCalendarOuterContainer}>
            <CalendarContainer className={classes.periodWithCalendarInnerContainer}>
                { props.children }
            </CalendarContainer>
        </div>
    )
}

const renderDatePickerWithCalendar = (props: Models.IDatepickerPeriodProps) => {
    const classes = DatepickerStyles()
    const ref = React.useRef<ReactDatePicker<never, undefined> | null>(null)
    const [state, setState] = React.useState({
        isStartOpen: true,
        isEndOpen: false,
    })

    return (
        <div className={classes.periodWithCalendarContainer}>
            <div className={classes.periodWithCalendarWrapper}>
                <div className={classes.periodWithCalendarIcon}>
                    <Icon
                        type={'Calendar'}
                        size={'ExtraSmall'}
                    />
                </div>
                <DatePicker
                    selected={props.startDate}
                    onChange={(date: Date | null) => {
                        props.onChangeStartDate(date ? date : new Date())
                    }}
                    locale={ru}
                    dateFormat={'dd.MM.yyyy'}
                    disabled={!props.isEnabled}
                    className={classes.periodWithCalendar}
                    placeholderText={'ДД.ММ.ГГГГ'}
                    open={state.isStartOpen}
                    showPopperArrow={false}
                    onFocus={() => {
                        if (!state.isStartOpen) {
                            setState({
                                isStartOpen: true,
                                isEndOpen: false,
                            })
                        }
                    }}
                    calendarContainer={(propsCalendar: ICalendarProps) => {
                        return renderCustomCalendar(propsCalendar, classes)
                    }}
                    renderCustomHeader={(params: ReactDatePickerCustomHeaderProps) => {
                        return renderCustomCalendarHeader(params, classes)
                    }}
                />
            </div>
            <div className={`${classes.periodWithCalendarWrapper} ${classes.periodWithCalendarPosition}`}>
                <div className={classes.periodWithCalendarIcon}>
                    <Icon
                        type={'Calendar'}
                        size={'ExtraSmall'}
                    />
                </div>
                <DatePicker
                    ref={ref}
                    selected={props.endDate}
                    onChange={(date: Date | null) => props.onChangeEndDate(date ? date : new Date())}
                    locale={ru}
                    dateFormat={'dd.MM.yyyy'}
                    disabled={!props.isEnabled || !props.startDate}
                    minDate={props.startDate}
                    className={classes.periodWithCalendar}
                    placeholderText={'ДД.ММ.ГГГГ'}
                    open={state.isEndOpen}
                    showPopperArrow={false}
                    onFocus={() => {
                        if (!state.isEndOpen) {
                            setState({
                                isStartOpen: false,
                                isEndOpen: true,
                            })
                        }
                    }}
                    calendarContainer={(propsCalendar: ICalendarProps) => {
                        return renderCustomCalendar(propsCalendar, classes)
                    }}
                    renderCustomHeader={(params: ReactDatePickerCustomHeaderProps) => {
                        return renderCustomCalendarHeader(params, classes)
                    }}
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
        case 'WithCalendar':
            return renderDatePickerWithCalendar(props)
        default:
            return renderDefault(props)
    }
}

export default Datepicker
