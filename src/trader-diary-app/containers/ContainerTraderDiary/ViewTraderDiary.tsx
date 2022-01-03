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

// Only for prototype
import { FooterMirasCopyright } from '../shared/Copyright/Copyright'

// import TextEditor from '../../components/shared/TextEditor/TextEditor'
// import Switcher from '../../components/shared/Switcher/Switcher'

const renderContainerByRoute = (props: IProps): React.ReactElement<Element> => {
    if (!props.inputAuthorization) {
        return <ContainerAuthorization containerName={'ContainerAllMashines'} />
    }

    return (
        <div>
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
                <Route path="/" element={<div>
                    <button onClick={() => props.performSignOut()}>Sign Out</button>
                </div>} />
            </Routes>
            <FooterMirasCopyright />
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
        // return <TextEditor type={'Default'} onExport={(value) => console.log(value)} />
        // return <Switcher type={'Small'} isEnabled={false} isChecked={false} onChange={() => null} id=";" />
        return renderContainerByRoute(this.props)
    }

    componentWillUnmount() {
        // Method for calling some function after container updated
        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' componentWillUnmount')
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ContainerTraderDiary)
