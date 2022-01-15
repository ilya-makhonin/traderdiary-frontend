import React from 'react'

import { NavigateButton } from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import PointStyles from './PointStyles'

const renderSmall = (props: Models.IPointProps) => {
    const classes = PointStyles({ colorType: props.colorType })

    return (
        <div className={classes.small} />
    )
}

const Point: React.FunctionComponent<Models.IPointProps> = (props: Models.IPointProps): React.ReactElement<Models.IPointProps> => {
    switch (props.type) {
        case 'Small':
            return renderSmall(props)
    }
}

export default Point
