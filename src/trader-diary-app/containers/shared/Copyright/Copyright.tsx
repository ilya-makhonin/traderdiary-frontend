/**
 * Footer prototype.
 *
 * @author Makhonin I.V.
 */

import React from 'react'

import './CopyrightStyles.css'

import img from './copyright_image.png'

export const FooterMirasCopyright: React.FunctionComponent = (): React.ReactElement<Element> => {
    return (
        <div className={'FooterContainer'}>
            <img
                className={'FooterImage'}
                src={img}
            />
        </div>
    )
}
