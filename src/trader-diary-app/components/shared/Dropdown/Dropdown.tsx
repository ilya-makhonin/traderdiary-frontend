import React from 'react'

import { Models } from 'trader-diary-models'

import DropdownStyles from './DropdownStyles'

const renderDefault = (props: Models.IDropdownProps): React.ReactElement<Models.IDropdownProps> => {
    const classes = DropdownStyles()

    return (
        <div className={classes.container}>
            <select
                className={classes.select}
                disabled={!props.isEnabled || props.dataList === null || props.dataList.length === 0}
                onChange={(event: React.ChangeEvent<HTMLSelectElement>) => props.onChange(event.target.value)}
            >
                <option
                    selected={!props.selectedItem}
                    disabled
                >
                    Выберите счёт
                </option>
                {
                    props.dataList
                        ? props.dataList.map((value: Models.IDropdownDataItem, index: number) => {
                            return (
                                <option
                                    selected={
                                        props.selectedItem
                                            ? props.selectedItem === value.id
                                            : undefined
                                    }
                                    value={value.id}
                                    key={`Dropdown-renderDefault-Select-Option-${JSON.stringify(value)}`}
                                >
                                    { value.title }
                                </option>
                            )
                        })
                        : null
                }
            </select>
        </div>
    )
}

const Dropdown: React.FunctionComponent<Models.IDropdownProps> =
(props: Models.IDropdownProps): React.ReactElement<Models.IDropdownProps> => {
    switch (props.type) {
        case 'Default':
            return renderDefault(props)
        default:
            return renderDefault(props)
    }
}

export default Dropdown
