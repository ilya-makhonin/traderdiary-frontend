import React from 'react'

import {
    Button,
    Icon,
    NavigateButton,
} from 'trader-diary-app'

import { List } from 'trader-diary-app'
import { Models } from 'trader-diary-models'

import {
    Link,
} from 'react-router-dom'

import HeaderCompositeStyles from './HeaderCompositeStyles'

const HeaderComposite: React.FunctionComponent<Models.IHeaderCompositeProps> = (props: Models.IHeaderCompositeProps): React.ReactElement<Models.IHeaderCompositeProps> => {
    if (props.type !== 'Default') {
        return <div />
    }

    const classes = HeaderCompositeStyles()

    return (
        <header className={classes.container}>
            <div className={classes.logo}>
                <Link to={'/'}>
                    <Icon
                        type={'BlueLogo'}
                        size={'Logo'}
                    />
                </Link>
            </div>
            <List
                type={'NavigationHeader'}
                dataList={props.sectionList}
            />
            <div className={classes.rightControls}>
                <Link to={props.connectLink.path}>
                    <NavigateButton
                        type={'Default'}
                        isEnabled={true}
                        isLoading={false}
                        isSelected={false}
                    >
                        { props.connectLink.title }
                    </NavigateButton>
                </Link>
                <div className={classes.logout}>
                    <Button
                        type={'Logout'}
                        isEnabled={true}
                        isLoading={false}
                        onClick={props.performLogout}
                    >
                        Выйти
                    </Button>
                </div>
            </div>
        </header>
    )
}

export default HeaderComposite
