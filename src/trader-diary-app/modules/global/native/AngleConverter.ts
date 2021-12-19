import { Enums } from 'trader-diary-app'

const minAngle: number = 0
const maxAngle: number = 360

const AngleConverter = (angle: number, offset: number, direction: Enums.OffsetDirectionType): number => {
    if (direction === 'Forward') {
        const preCalculate: number = angle + offset

        if (preCalculate <= maxAngle) {
            return preCalculate
        } else {
            return preCalculate % maxAngle
        }
    }

    if (direction === 'Back') {
        const preCalculate: number = angle - offset

        if (preCalculate >= minAngle) {
            return preCalculate
        } else {
            return maxAngle - Math.abs(preCalculate)
        }
    }

    throw new Error('Error direction type!')
}

export default AngleConverter
