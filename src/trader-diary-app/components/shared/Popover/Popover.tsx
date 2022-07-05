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
            {
                props.isOpen
                    ? <div className={classes.popover}>
                        { props.children }
                    </div>
                    : null
            }
        </div>
    )
}

export default Popover
