import React from 'react'

import { Models } from 'trader-diary-models'

import PopoverStyles from './PopoverStyles'

const Popover: React.FunctionComponent<Models.IPopoverProps> = (props: Models.IPopoverProps): React.ReactElement<Models.IPopoverProps> => {
    if (props.type !== 'Default') {
        return <div />
    }

    const classes = PopoverStyles()
    const refTarget: React.MutableRefObject<HTMLDivElement | null> = React.useRef(null)
    const refPopover: React.MutableRefObject<HTMLDivElement | null> = React.useRef(null)

    React.useEffect(() => {
        // TODO
    })

    return (
        <div
            className={classes.container}
        >
            <div
                ref={refTarget}
                className={classes.target}
                onClick={() => props.onTapTarget()}
            >
                { props.target }
            </div>
            <div
                ref={refPopover}
                className={classes.popover}
                style={{
                    display: props.isOpen ? 'block' : 'none',
                }}
            >
                { props.children }
            </div>
        </div>
    )
}

export default Popover
