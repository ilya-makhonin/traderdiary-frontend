import React from 'react'
import { GlobalUtil } from 'trader-diary-app'
import { Models } from 'trader-diary-models'

import TextStyles from './TextStyles'

const Text: React.FunctionComponent<Models.ITextProps> = (props: Models.ITextProps): React.ReactElement<Element> => {
    if (props.title === undefined && props.children === undefined) {
        return <div/>
    }

    const classes = TextStyles(props)

    let classNameByType: string | null = null
    let classNameByTypeWeight: string | null = null

    switch (props.sizeType) {
        case 'XXLarge':
            classNameByType = classes.xxl
            break
        case 'Extra':
            classNameByType = classes.extra
            break
        case 'H1':
            classNameByType = classes.h1
            break
        case 'H2':
            classNameByType = classes.h2
            break
        case 'Title':
            classNameByType = classes.title
            break
        case 'SubTitle':
            classNameByType = classes.subTitle
            break
        case 'Description':
            classNameByType = classes.description
            break
        case 'Caption':
            classNameByType = classes.caption
            break
        case 'Calibri':
            classNameByType = classes.calibri
            break
        default:
            classNameByType = classes.title
    }

    switch (props.weightType) {
        case 'Regular':
            classNameByTypeWeight = props.type === 'Questrial' ? classes.questrialRegular : classes.robotoRegular
            break
        case 'Black':
            classNameByTypeWeight = props.type === 'Questrial' ? classes.questrialBlack : classes.robotoBlack
            break
        case 'Bold':
            classNameByTypeWeight = props.type === 'Questrial' ? classes.questrialBold : classes.robotoBold
            break
        case 'Light':
            classNameByTypeWeight = props.type === 'Questrial' ? classes.questrialLight : classes.robotoLight
            break
        case 'Medium':
            classNameByTypeWeight = props.type === 'Questrial' ? classes.questrialMedium : classes.robotoMedium
            break
        case 'Thin':
            classNameByTypeWeight = props.type === 'Questrial' ? classes.questrialThin : classes.robotoThin
            break
        default:
            classNameByTypeWeight = props.type === 'Questrial' ? classes.questrialRegular : classes.robotoRegular
    }

    return (
        <div
            className={GlobalUtil.classNames(
                classNameByType,
                classNameByTypeWeight,
                classes.baseTextStyles
            )}
        >
            {props.children ? props.children : props.title}
        </div>
    )
}

export default Text
