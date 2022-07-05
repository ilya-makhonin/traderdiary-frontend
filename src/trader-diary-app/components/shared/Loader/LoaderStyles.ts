import {createUseStyles} from 'react-jss'

import { Enums } from 'trader-diary-enums'
import { ColorsPlatform } from 'trader-diary-app'

interface IStyleProps {
    opacity: string | number,
    backgroundColor?: Enums.ColorType,
    isAbsolute?: boolean,
}

const gif = {
    white: require('./ic_loader_white.gif'),
    dark: require('./ic_loader_dark.gif'),
}

const Styles = createUseStyles({
    container: {
        width: '100%',
        height: '100%',
        minWidth: '60px',
        minHeight: '60px',
        position: (props: IStyleProps) => props.isAbsolute
            ? 'absolute'
            : 'static',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: (props: IStyleProps) => props.backgroundColor
            ? ColorsPlatform.getColorsByType(props.backgroundColor)
            : 'transparent',
        zIndex: 1,
    },

    loader: {
        width: '56px',
        height: '56px',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        backgroundOrigin: 'content-box',
        backgroundSize: 'cover',
    },

    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        height: '100%',
        width: '100%',
        backgroundColor: 'transparent',
        transitionProperty: 'opacity',
        transitionDuration: '1s',
        zIndex: '10',
        opacity: (props: IStyleProps) => props.opacity,
    },

    loaderWhite: {
        backgroundImage: `url(${gif.white.default ? gif.white.default : gif.white})`,
        backgroundSize: '100%',
        backgroundRepeat: 'no-repeat',
        width: '100%',
        height: '100%',
    },

    loaderDark: {
        backgroundImage: `url(${gif.dark.default ? gif.dark.default : gif.dark})`,
        backgroundSize: '100%',
        backgroundRepeat: 'no-repeat',
        width: '100%',
        height: '100%',
    },
})

export default Styles
