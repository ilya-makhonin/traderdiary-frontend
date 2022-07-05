import React from 'react'

import { Models } from 'trader-diary-models'

import LoaderStyles from './LoaderStyles'

const renderOverlay = (props: Models.ILoaderProps): React.ReactElement => {
    const [isVisible, setIsVisible] = React.useState<boolean>(false)
    const [opacity, setOpacity] = React.useState<number>(0)
    React.useEffect(
        () => {
            if (props.isVisible !== undefined && props.isVisible === true) {
                setIsVisible(true)
                setOpacity(1)
            } else {
                setTimeout(() => setOpacity(0), 200)
                setTimeout(() => setIsVisible(false), 1200)
            }
        },
        [props.isVisible]
    )

    const classes = LoaderStyles({opacity: opacity})

    return isVisible ? <div className={classes.overlay} /> : <div />
}

const renderDefault = (props: Models.ILoaderProps): React.ReactElement => {
    const classes = LoaderStyles({
        opacity: null,
        backgroundColor: props.backgroundColor,
        isAbsolute: props.isAbsolute,
    })

    return (
        props.isVisible
            ? <div className={classes.container}>
                <div className={classes.loader}>
                    <div
                        className={
                            props.colorType === 'White'
                                ? classes.loaderWhite
                                : classes.loaderDark
                        } />
                </div>
            </div>
            : <div />
    )
}

const Loader: React.FunctionComponent<Models.ILoaderProps> = (props: Models.ILoaderProps): React.ReactElement => {
    switch (props.type) {
        case 'Default':
            return renderDefault(props)
        case 'Overlay':
            return renderOverlay(props)
        default:
            return renderDefault(props)
    }
}

export default Loader
