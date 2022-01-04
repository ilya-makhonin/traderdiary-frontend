import React from 'react'

import {
    Button,
    Icon,
    NavigateButton,
} from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import {
    Link,
} from 'react-router-dom'

import HeaderCompositeStyles from './HeaderCompositeStyles'

const HeaderComposite: React.FunctionComponent<Models.IHeaderCompositeProps> = (props: Models.IHeaderCompositeProps): React.ReactElement<Models.IHeaderCompositeProps> => {
    const classes = HeaderCompositeStyles()

    return (
        <div className={classes.container}>
            <div className={classes.logo}>
                <Link to={'/'}>
                    <Icon
                        type={'BlueLogo'}
                        size={'Logo'}
                    />
                </Link>
            </div>
            <div className={classes.sectionList}>
                {
                    props.sectionList.map((value: Models.IHeaderCompositeSectionItem, index: number) => {
                        const strData = JSON.stringify(value)

                        return (
                            <div className={classes.sectionItem}>
                                <Link
                                    to={value.path}
                                    key={`HeaderComposite-SectionItem-Link-${strData}-${index}`}
                                >
                                    <NavigateButton
                                        type={'Default'}
                                        isEnabled={true}
                                        isLoading={false}
                                        isSelected={value.isSelected}
                                        key={`HeaderComposite-SectionItem-NavigateButton-${strData}-${index}`}
                                    >
                                        { value.title }
                                    </NavigateButton>
                                </Link>
                            </div>
                        )
                    })
                }
            </div>
            <div className={classes.rightControls}>
                <Link to={props.connectPath}>
                    <NavigateButton
                        type={'Default'}
                        isEnabled={true}
                        isLoading={false}
                        isSelected={false}
                    >
                        Обратная связь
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
        </div>
    )
}

export default HeaderComposite
