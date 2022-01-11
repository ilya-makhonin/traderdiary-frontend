import {createUseStyles} from 'react-jss'

import { Enums } from 'trader-diary-enums'
import { ColorsPlatform } from 'trader-diary-app'

interface IPointStyles {
    colorType: Enums.ColorType,
}

const Styles = createUseStyles((props: IPointStyles) => ({
    small: {
        width: 10,
        height: 10,
        backgroundColor: ColorsPlatform.getColorsByType(props.colorType),
        borderRadius: '50%',
    },
}))

export default Styles
