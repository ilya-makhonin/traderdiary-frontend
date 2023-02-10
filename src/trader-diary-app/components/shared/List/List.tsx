import React from 'react'

import { Link } from 'react-router-dom'

import {
    Button,
    Icon,
    Input,
    NavigateButton,

    GlobalUtil,
} from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import ListStyles from './ListStyles'

const renderNavigationHeader = (props: Models.IListProps): React.ReactElement<Models.IListProps> => {
    const dataList: Models.ILinkItem[] | null = props.dataList

    if (!dataList) {
        return <div/>
    }

    const classes = ListStyles()

    return (
        <div className={classes.navigationContainer}>
            <div className={classes.navigationList}>
                {
                    dataList.map((value: Models.ILinkItem, index: number) => {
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
                                        isSelected={window.location.pathname === value.path}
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
    const dataList: Models.ILinkItem[] | null = props.dataList

    if (!dataList) {
        return <div/>
    }

    const classes = ListStyles()

    return (
        <div className={classes.navigationListContainer}>
            {
                dataList.map((value: Models.ILinkItem, index: number) => {
                    const strData = JSON.stringify(value)
                    const [state, setState] = React.useState({
                        isOpenEditor: false,
                        value: value.title,
                    })

                    if (state.isOpenEditor && props.onGetData) {
                        return (
                            <div
                                className={classes.navigationListItemInput}
                                key={`List-SectionItem-List-Input-${strData}-${index}`}
                                onKeyDown={(event: React.KeyboardEvent<HTMLDivElement>) => {
                                    if (event.key === 'Enter') {
                                        setState({
                                            ...state,
                                            isOpenEditor: false,
                                        })

                                        if (value.title !== state.value && state.value.length > 0 && props.onGetData) {
                                            const id: string[] = value.path.split('/')

                                            props.onGetData({
                                                id: id[id.length - 1],
                                                title: state.value,
                                            })
                                        }
                                    }
                                }}>
                                <Input
                                    type={'MainGoal'}
                                    value={state.value}
                                    placeholder={''}
                                    label={''}
                                    onChange={(newValue: string) => setState({
                                        ...state,
                                        value: newValue,
                                    })}
                                    isError={false}
                                    checkError={(isError: boolean) => null}
                                />
                            </div>
                        )
                    }

                    return (
                        <div
                            className={
                                GlobalUtil.classNames(
                                    classes.navigationListItemBase,
                                    dataList.length - 1 === index
                                        ? classes.navigationListItemLast
                                        : classes.navigationListItem
                                )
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
                            {
                                props.isEdited && props.onGetData
                                    ? <div className={classes.navigationListItemEdit}>
                                        <Button
                                            type={'RoundIcon'}
                                            isEnabled={true}
                                            isLoading={false}
                                            onClick={() => {
                                                setState({
                                                    ...state,
                                                    isOpenEditor: true
                                                })
                                            }}
                                        >
                                            <Icon
                                                type={'Editing'}
                                                size={'Logout'}
                                            />
                                        </Button>
                                    </div>
                                    : null
                            }
                            {
                                props.isDeleted && props.onDeleteData
                                    ? <div className={classes.navigationListItemEdit}>
                                        <Button
                                            type={'RoundIcon'}
                                            isEnabled={true}
                                            isLoading={false}
                                            onClick={() => {
                                                const id: string[] = value.path.split('/')

                                                if (props.onDeleteData) {
                                                    props.onDeleteData(id[id.length - 1])
                                                }
                                            }}
                                        >
                                            <Icon
                                                type={'Trash'}
                                                size={'Logout'}
                                            />
                                        </Button>
                                    </div>
                                    : null
                            }
                        </div>
                    )
                })
            }
        </div>
    )
}

const renderStatisticList = (props: Models.IListProps): React.ReactElement<Models.IListProps> => {
    const dataList: Models.ILinkItem[] | null = props.dataList

    if (!dataList) {
        return <div/>
    }

    const classes = ListStyles()

    return (
        <div className={classes.navigationListContainer}>
            {
                dataList.map((value: Models.ILinkItem, index: number) => {
                    const strData = JSON.stringify(value)

                    return (
                        <div
                            className={
                                dataList.length - 1 === index
                                    ? ''
                                    : classes.navigationListItem
                            }
                            key={`List-SectionItem-List-${strData}-${index}`}
                        >
                            <Button
                                type={'Default'}
                                isEnabled={true}
                                isLoading={false}
                                onClick={() => value.onClick ? value.onClick() : null}
                                key={`List-SectionItem-NavigateListButton-${strData}-${index}`}
                            >
                                { value.title }
                            </Button>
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
        case 'StatisticList':
            return renderStatisticList(props)
        default:
            return renderNavigationHeader(props)
    }
}

export default List
