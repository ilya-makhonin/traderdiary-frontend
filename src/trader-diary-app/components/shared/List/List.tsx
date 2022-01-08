import React from 'react'

import { Link } from 'react-router-dom'

import { NavigateButton } from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import ListStyles from './ListStyles'

const renderNavigationHeader = (props: Models.IListProps): React.ReactElement<Models.IListProps> => {
    const classes = ListStyles()

    return (
        <div className={classes.navigationContainer}>
            <div className={classes.navigationList}>
                {
                    props.dataList.map((value: Models.ILinkItem, index: number) => {
                        const strData = JSON.stringify(value)

                        return (
                            <div
                                className={classes.navigationItem}
                                key={`List-SectionItem-${strData}-${index}`}
                            >
                                <Link
                                    to={value.path}
                                    key={`List-SectionItem-Link-${strData}-${index}`}
                                >
                                    <NavigateButton
                                        type={'Default'}
                                        isEnabled={true}
                                        isLoading={false}
                                        isSelected={window.location.pathname.slice(1) === value.path}
                                        key={`List-SectionItem-NavigateButton-${strData}-${index}`}
                                    >
                                        { value.title }
                                    </NavigateButton>
                                </Link>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

const renderNavigationList = (props: Models.IListProps): React.ReactElement<Models.IListProps> => {
    const classes = ListStyles()

    return (
        <div className={classes.navigationListContainer}>
            {
                props.dataList.map((value: Models.ILinkItem, index: number) => {
                    const strData = JSON.stringify(value)

                    return (
                        <div
                            className={
                                props.dataList.length - 1 === index
                                    ? ''
                                    : classes.navigationListItem
                            }
                            key={`List-SectionItem-List-${strData}-${index}`}
                        >
                            <Link
                                to={value.path}
                                key={`List-SectionItem-LinkList-${strData}-${index}`}
                            >
                                <NavigateButton
                                    type={'Big'}
                                    isEnabled={true}
                                    isLoading={false}
                                    key={`List-SectionItem-NavigateListButton-${strData}-${index}`}
                                >
                                    { value.title }
                                </NavigateButton>
                            </Link>
                        </div>
                    )
                })
            }
        </div>
    )
}

const List: React.FunctionComponent<Models.IListProps> = (props: Models.IListProps): React.ReactElement<Models.IListProps> => {
    switch (props.type) {
        case 'NavigationHeader':
            return renderNavigationHeader(props)
        case 'NavigationList':
            return renderNavigationList(props)
        default:
            return renderNavigationHeader(props)
    }
}

export default List
