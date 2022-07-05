import React from 'react'

import { Models } from 'trader-diary-models'

import PopoverStyles from './PopoverStyles'

interface IState {
    x: number | null,
    y: number | null,
}

const X_OFFSET: number = 20
const Y_OFFSET: number = 20

const getX = (x: number, windowWidth: number, popoverWidth: number) => {
    if (x + popoverWidth <= windowWidth) {
        return x
    }

    return windowWidth - popoverWidth - X_OFFSET
}

const getY = (y: number, windowHeight: number, popoverHeight: number): number => {
    if (y + popoverHeight <= windowHeight) {
        return y - Y_OFFSET
    }

    return windowHeight - popoverHeight - Y_OFFSET
}

const getPopoverStyles = (position: IState): React.CSSProperties => {
    return {
        position: 'absolute',
        top: position.y || 0,
        left: position.x || 0,
        visibility: (position.x !== null && position.y !== null)
            ? 'visible'
            : 'hidden',
        zIndex: 600,
    }
}

const PopoverPosition: React.FunctionComponent<Models.IPopoverPositionProps> = (props: Models.IPopoverPositionProps): React.ReactElement<Models.IPopoverPositionProps> => {
    if (props.type !== 'Default') {
        return <div />
    }

    const classes = PopoverStyles()

    const [isOpen, setIsOpen] = React.useState<boolean>(false)
    const [position, setPosition] = React.useState<IState>({
        x: null,
        y: null,
    })

    const refTarget: React.MutableRefObject<HTMLDivElement | null> = React.useRef(null)
    const refPopover: React.MutableRefObject<HTMLDivElement | null> = React.useRef(null)

    React.useEffect(() => {
        if (
            position.x === null &&
            position.y === null &&
            refTarget.current &&
            refPopover.current &&
            isOpen
        ) {
            const targetBoundingClientRect: DOMRect = refTarget.current.getBoundingClientRect()
            const popoverBoundingClientRect: DOMRect = refPopover.current.getBoundingClientRect()

            const x: number = getX(
                targetBoundingClientRect.x,
                window.innerWidth,
                popoverBoundingClientRect.width,
            )

            const y: number = getY(
                targetBoundingClientRect.y,
                window.innerHeight,
                popoverBoundingClientRect.height,
            )

            setPosition({
                x: x,
                y: y,
            })
        }
    })

    return (
        <div className={classes.container}>
            <div
                ref={refTarget}
                className={classes.target}
                onClick={() => setIsOpen(true)}
            >
                { props.getTarget() }
            </div>
            {
                isOpen
                    ? <div
                        className={classes.layout}
                        onClick={(event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
                            if (event.target === event.currentTarget) {
                                setIsOpen(false)
                                setPosition({ x: null, y: null })

                                if (refPopover.current && props.isExtractTargetValue) {
                                    const inputSelect: HTMLInputElement | null = refPopover.current.querySelector('input')
                                    const textareaSelect: HTMLTextAreaElement | null = refPopover.current.querySelector('textarea')

                                    const result: string | null = inputSelect
                                        ? inputSelect.value
                                        : textareaSelect
                                            ? textareaSelect.value
                                            : ''

                                    props.onClickLayout(result)
                                }
                            }
                        }}
                    >
                        <div
                            ref={refPopover}
                            style={getPopoverStyles(position)}
                        >
                            {props.getPopover(
                                () => {
                                    setIsOpen(false)
                                    setPosition({ x: null, y: null })
                                }
                            )}
                        </div>
                    </div>
                    : null
            }
        </div>
    )
}

export default PopoverPosition
