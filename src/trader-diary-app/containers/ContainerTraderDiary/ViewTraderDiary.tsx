/**
 * Container of TraderDiary.
 *
 * @author Makhonin I.V.
 */

import React from 'react'
import { connect } from 'react-redux'

import {
    Config,
    GlobalUtil,

    Button,
    Icon,
} from 'trader-diary-app'

import { Models } from 'trader-diary-models'
import { State } from 'trader-diary-app'

import {
    mapStateToProps,
    mapDispatchToProps,

    IProps,
} from './TraderDiaryConnection'

import {
    Link,
    Route,
    Routes,

} from 'react-router-dom'

import ContainerAuthorization from '../ContainerAuthorization/ViewAuthorization'
import ContainerAllMashines from '../ContainerAllMashines/ViewAllMashines'

const FooterMirasCopyright: React.FunctionComponent = (): React.ReactElement<Element> => {
    return (
        <div
            style={{
                width: 300,
                position: 'absolute',
                right: 0,
                bottom: 0,
                display: 'flex',
                justifyContent: 'flex-end',
            }}
        >
            <img
                src={require('./copyright.png').default}
                style={{
                    width: 300,
                }}
            />
        </div>
    )
}

const renderContainerByRoute = (props: IProps): React.ReactElement<Element> => {
    return (
        <div>
            {/*<Link to="/">Main</Link>*/}
            <Routes>
                <Route path="/other" element={
                    <Button
                        type={'Icon'}
                        isEnabled
                        isLoading
                        onClick={() => null}
                    >
                       <Icon
                           type={'CheckboxOn'}
                           size={'Large'}
                       />
                    </Button>
                } />
                <Route path="/" element={<ContainerAuthorization containerName={'ContainerAllMashines'} />} />
            </Routes>
            <FooterMirasCopyright/>
        </div>
    )
}

class ContainerTraderDiary extends React.PureComponent<IProps> {
    isDev: boolean = Config.getIsDevelopmentMode()

    componentDidMount() {
        // Method for calling some function after container mounting
        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' componentDidMount')
    }

    componentDidUpdate() {
        // Method for calling some function after container updated
        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' componentDidUpdate')
    }

    render() {
        // TODO - Add routing
        return renderContainerByRoute(this.props)
    }

    componentWillUnmount() {
        // Method for calling some function after container updated
        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' componentWillUnmount')
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ContainerTraderDiary)
