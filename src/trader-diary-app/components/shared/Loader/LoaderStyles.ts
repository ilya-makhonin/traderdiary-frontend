import {createUseStyles} from 'react-jss'

const LoaderWhite = require('./ic_loader_white.gif')
const LoaderDark = require('./ic_loader_dark.gif')

interface IStyleProps {
    opacity: string | number,
}

const Styles = createUseStyles({
    container: {
        width: '100%',
        height: '100%',
        minWidth: '60px',
        minHeight: '60px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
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
        opacity: (props: IStyleProps) => props.opacity,
    },

    loaderWhite: {
        backgroundImage: `url(${LoaderWhite})`,
        backgroundSize: '100%',
        backgroundRepeat: 'no-repeat',
        width: '100%',
        height: '100%',
    },

    loaderDark: {
        backgroundImage: `url(${LoaderDark})`,
        backgroundSize: '100%',
        backgroundRepeat: 'no-repeat',
        width: '100%',
        height: '100%',
    },
})

export default Styles