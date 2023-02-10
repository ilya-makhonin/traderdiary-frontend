import {createUseStyles} from 'react-jss'
import { ColorsPlatform } from 'trader-diary-app'

const Styles = createUseStyles({
    containerDefault: {
        width: 360,
        backgroundColor: ColorsPlatform.getColorsByType('White'),
        borderRadius: 4,
        margin: 0,
        padding: 0,
    },

    containerTable: {
        width: '100%',
        margin: 0,
        padding: 0,
        overflow: 'hidden',
        position: 'relative'
    },

    dropzone: {
        height: 160,
        border: '2px dashed rgba(0, 66, 105, 0.28)',
    },

    inputLabelDefault: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: 45,
    },

    inputLabelTable: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: 84,
        overflow: 'hidden',
    },

    inputLabelTableButton: {
        width: 158,
        height: 32,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 66, 105, 0.07)',
        borderRadius: 4,
        marginTop: 12,
    },

    inputLabelTableButtonText: {
        padding: 0,
        paddingBottom: 4,
        margin: 0,
        marginLeft: 11,
    },

    previewOneFile: {
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        boxSizing: 'border-box',
        overflow: 'hidden',
    },

    previewOneFileImage: {
        height: '100%',
    },

    closeButton: {
        position: 'absolute',
        right: 0,
        zIndex: 1,
    },
})

export default Styles
