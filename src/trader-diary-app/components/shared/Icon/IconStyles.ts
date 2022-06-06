import {createUseStyles} from 'react-jss'

const Styles = createUseStyles({
    xxSmall: {
        width: '12px',
        height: '12px',
    },

    extraSmall: {
        width: '16px',
        height: '16px',
    },

    logout: {
        width: '24px',
        height: '24px',
    },

    small: {
        width: '28px',
        height: '28px',
    },

    medium: {
        width: '34px',
        height: '34px',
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

    logo: {
        width: '40px',
        height: '35px',
    },

    loginQuotes: {
        width: '28px',
        height: '20px',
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
