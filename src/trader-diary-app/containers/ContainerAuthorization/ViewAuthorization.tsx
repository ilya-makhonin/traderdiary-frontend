/**
 * Container of Authorization.
 *
 * @author Makhonin I.V.
 */

import React from 'react'
import { connect } from 'react-redux'

import {

    Button,
    Icon,
    Input,
    Text,

    Config,
    GlobalUtil,

} from 'trader-diary-app'

import './ViewAuthorizationStyles.css'

import {
    mapStateToProps,
    mapDispatchToProps,

    IProps,
} from './AuthorizationConnection'

class ContainerAuthorization extends React.PureComponent<IProps> {
    setIntervalIndex: number | undefined
    isDev: boolean = Config.getIsDevelopmentMode()

    componentDidMount() {
        this.props.performContainerInit()

        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' componentDidMount')
    }

    componentDidUpdate() {
        // Method for calling some function after container updated
        // if (this.setIntervalIndex === undefined) {
        //     this.setIntervalIndex = window.setInterval(() => {}, 5000)
        // }

        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' ComponentDidUpdate')
    }

    render() {

        GlobalUtil.checkTime.performanceCheckStart(this.props.containerName)

        const result: React.ReactElement<Element> = (
            <div className={'AuthorizationContainer'}>
                <div className={'AuthorizationAside'}>
                    <div className={'AuthorizationAsideHeader'}>
                        <div className={'AuthorizationAsideHeaderLogo'}>
                            <Icon
                                type={'WhiteLogo'}
                                size={'Logo'}
                            />
                            <div className={'AuthorizationAsideHeaderLogoText'}>
                                <Text
                                    type={'Roboto'}
                                    weightType={'Regular'}
                                    whiteSpace={'Normal'}
                                    sizeType={'Description'}
                                    color={'White'}
                                >
                                    Trading diary
                                </Text>
                            </div>
                        </div>
                    </div>
                    <div className={'AuthorizationAsideQuotes'}>
                        <div className={'AuthorizationAsideIconQuotes'}>
                            <Icon
                                type={'LightBlueQuotes'}
                                size={'LoginQuotes'}
                            />
                        </div>
                        <div className={'AuthorizationAsideQuotesText'}>
                            <Text
                                type={'Roboto'}
                                weightType={'Regular'}
                                whiteSpace={'PreWrap'}
                                sizeType={'Title'}
                                color={'White'}
                            >
                                {
                                    'The passage experienced a surge in popularity\n' +
                                    'during the 1960s when Letraset used it on their dry-\n' +
                                    'transfer sheets, and again during the 90s as desktop\n' +
                                    'publishers bundled the text with their software.'
                                }
                            </Text>
                        </div>
                        <div className={'AuthorizationAsideQuotesAuthor'}>
                            <div className={'AuthorizationAsideQuotesAuthorText'}>
                                <Text
                                    type={'Roboto'}
                                    weightType={'Regular'}
                                    whiteSpace={'Normal'}
                                    sizeType={'SubTitle'}
                                    color={'White'}
                                >
                                    Vincent Obi
                                </Text>
                            </div>
                            <Icon
                                type={'GreenCheck'}
                                size={'ExtraSmall'}
                            />
                        </div>
                        <div className={'AuthorizationAsideQuotesCorner'}>
                            <Icon
                                type={'WhiteLoginCorner'}
                                size={'Small'}
                            />
                        </div>
                    </div>
                </div>
                <div className={'AuthorizationLoginContainer'}>
                    <div className={'AuthorizationLoginForm'}>
                        <Text
                            type={'Roboto'}
                            weightType={'Bold'}
                            whiteSpace={'Normal'}
                            sizeType={'Extra'}
                            color={'Black'}
                            align={'Center'}
                        >
                            Вход
                        </Text>
                        <div className={'AuthorizationInputContainer'}>
                            <div className={'AuthorizationInputLogin'}>
                                <Input
                                    type={'Login'}
                                    value={this.props.inputLogin}
                                    placeholder={'Введите логин'}
                                    label={'Логин'}
                                    onChange={(value: string): void => this.props.performInputLogin(value)}
                                    isError={false}
                                    checkError={() => null}
                                />
                            </div>
                            <div className={'AuthorizationInputPassword'}>
                                <Input
                                    type={'Password'}
                                    value={this.props.inputPassword}
                                    placeholder={'Введите пароль'}
                                    label={'Пароль'}
                                    onChange={(value: string): void => this.props.performInputPassword(value)}
                                    isError={false}
                                    checkError={() => null}
                                />
                            </div>
                            <div className={'AuthorizationButtonLogin'}>
                                <Button
                                    type={'FullWidth'}
                                    isEnabled={true}
                                    isLoading={false}
                                    onClick={() => null}
                                >
                                    Войти
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )

        GlobalUtil.checkTime.performanceCheckStop(this.props.containerName, 100, this.isDev)

        return result
    }

    componentWillUnmount() {
        clearInterval(this.setIntervalIndex)
        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' componentWillUnmount')
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ContainerAuthorization)
