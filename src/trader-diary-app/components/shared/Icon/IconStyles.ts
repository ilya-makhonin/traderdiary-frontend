import {createUseStyles} from 'react-jss'

const Styles = createUseStyles({
    extraSmall: {
        width: '14px',
        height: '14px',
    },

    small: {
        width: '20px',
        height: '20px',
    },

    large: {
        width: '52px',
        height: '52px',
    },

    extraLarge: {
        width: '65px',
        height: '65px',
    },

    loader: {
        width: '150px',
        height: '150px',
    },

    regular: {
        width: '100%',
        height: '100%',
        backgroundSize: 'contain !important',
    },

    fullScreen: {
        // height: '100%',
        width: '100%',
        backgroundPosition: 'center !important',
    },

    baseIconStyles: {
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: '50% 50%',
        padding: 0,
        margin: 0,
    },

    rotate: (rotate: number) => ({
        transform: `rotate(${rotate}deg)`,
    }),
})

export default Styles
