/**
 * Container of Settings.
 *
 * @author Makhonin I.V.
 */

import React from 'react'
import { connect } from 'react-redux'
import { Link } from 'react-router-dom'

import {

    Button,
    DatepickerPeriod,
    Dropdown,
    Icon,
    Input,
    List,
    NavigateButton,
    Tab,
    Text,

    TitleComposite,

    Config,
    GlobalUtil,

} from 'trader-diary-app'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'

import { defaultValues } from '../../common/DefaultValues'

import { getTabItemByCentFixType } from '../../common/Util'

import {
    linkMain,
    linkContact,
    pageLinkList,
} from '../../modules/Routes'

import './ViewSettingsStyles.css'

import {
    mapStateToProps,
    mapDispatchToProps,

    IProps,
} from './SettingsConnection'

const renderHeader = (props: IProps) => {
    return (
        <div className={'SettingsHeaderContainer'}>
            <div className={'SettingsHeaderLogo'}>
                <Link to={linkMain.path}>
                    <Icon
                        type={'BlueLogo'}
                        size={'Logo'}
                    />
                </Link>
            </div>
            <div className={'SettingsHeaderControl'}>
                <div className={'SettingsHeaderContact'}>
                    <Link to={linkContact.path}>
                        <NavigateButton
                            type={'Small'}
                            isEnabled={true}
                            isLoading={false}
                        >
                            { linkContact.title }
                        </NavigateButton>
                    </Link>
                </div>
                <div className={'SettingsHeaderLogout'}>
                    <Button
                        type={'Logout'}
                        isEnabled={true}
                        isLoading={false}
                        onClick={props.performSignOut}
                    >
                        Выйти
                    </Button>
                </div>
            </div>
        </div>
    )
}

const renderNavigation = (props: IProps) => {
    return (
        <div className={'SettingsNavigationContainer'}>
            <div className={'SettingsNavigationListContainer'}>
                <List
                    type={'NavigationList'}
                    dataList={pageLinkList}
                />
            </div>
        </div>
    )
}

const renderSettings = (props: IProps) => {
    return (
        <div className={'SettingsInputContainer'}>
            <div className={'SettingsInputColumnTitle'}>
                {
                    /*
                        <div className={'SettingsInputTitle'}>
                            <Text
                                type={'Roboto'}
                                sizeType={'H2'}
                                weightType={'Regular'}
                                whiteSpace={'Normal'}
                                color={'Denim'}
                            >
                                Комиссия брокера за сделки
                            </Text>
                        </div>
                     */
                }

                <div className={'SettingsInputTitle'}>
                    <Text
                        type={'Roboto'}
                        sizeType={'H2'}
                        weightType={'Regular'}
                        whiteSpace={'Normal'}
                        color={'Denim'}
                    >
                        Архивирование сделок
                    </Text>
                </div>

                <div className={'SettingsInputTitle'}>
                    <Text
                        type={'Roboto'}
                        sizeType={'H2'}
                        weightType={'Regular'}
                        whiteSpace={'Normal'}
                        color={'Denim'}
                    >
                        Округление
                    </Text>
                </div>
            </div>

            <div className={'SettingsInputColumnInput'}>
                {
                    /*
                        <div className={'SettingsInput'}>
                            <Input
                                type={'Percent'}
                                value={props.inputBrokerCommission || ''}
                                label={''}
                                placeholder={''}
                                onChange={(value: string) => props.performInputBrokerCommission(value)}
                                isError={false}
                                checkError={() => null}
                            />
                        </div>
                     */
                }

                <div className={'SettingsArchiveInput'}>
                    <Dropdown
                        type={'Default'}
                        isEnabled={props.billList.phase === 'Success'}
                        dataList={props.billList.data ? props.billList.data.data : []}
                        selectedItem={props.inputArchiveBill}
                        onChange={(value: string) => props.performInputArchiveBill(value)}
                    />
                    <div className={'SettingsArchivePeriodContainer'}>
                        <DatepickerPeriod
                            type={'Default'}
                            startDate={props.inputStartArchiveDate}
                            endDate={props.inputEndArchiveDate}
                            onChangeStartDate={(newDate: Date) => props.performInputArchiveStartDate(newDate)}
                            onChangeEndDate={(newDate: Date) => props.performInputArchiveEndDate(newDate)}
                            isEnabled={true}
                        />
                    </div>
                    <Button
                        type={'UpperTitleWithCountur'}
                        isEnabled={
                            props.billList.phase === 'Success' &&
                            props.billList.data !== null &&
                            props.inputArchiveBill !== null &&
                            props.inputStartArchiveDate !== null &&
                            props.inputEndArchiveDate !== null
                        }
                        isLoading={false}
                        onClick={() => props.performArchive()}
                    >
                        Архивировать
                    </Button>
                </div>

                <div className={'SettingsInput'}>
                    <Tab<Enums.CentFixType>
                        type={'Default'}
                        inputValue={getTabItemByCentFixType(props.inputCentFix)}
                        dataList={defaultValues.SettingsTabList}
                        onChange={(value: Models.ITabItem<Enums.CentFixType>) => props.performInputCentFix(value.value)}
                    />
                </div>
            </div>
        </div>
    )
}

const Content = (props: IProps) => {
    return (
        <div className={'SettingsContainer'}>
            { renderHeader(props) }

            <TitleComposite
                type={'Default'}
                title={'Настройки'}
            />

            <div className={'SettingsContentContainer'}>
                <div className={'SettingsContent'}>
                    { renderSettings(props) }
                </div>

                { renderNavigation(props) }
            </div>
        </div>
    )
}

class ContainerSettings extends React.PureComponent<IProps> {
    setIntervalIndex: number | undefined
    isDev: boolean = Config.getIsDevelopmentMode()

    componentDidMount() {
        this.props.performContainerInit()

        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' componentDidMount')
    }

    componentDidUpdate() {
        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' ComponentDidUpdate')
    }

    render() {

        GlobalUtil.checkTime.performanceCheckStart(this.props.containerName)

        const result: React.ReactElement<Element> = <Content {...this.props} />

        GlobalUtil.checkTime.performanceCheckStop(this.props.containerName, 100, this.isDev)

        return result
    }

    componentWillUnmount() {
        clearInterval(this.setIntervalIndex)
        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' componentWillUnmount')
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ContainerSettings)
