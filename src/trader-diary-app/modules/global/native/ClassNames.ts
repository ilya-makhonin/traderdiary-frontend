import classNames from 'classnames'
import { ClassValue } from 'classnames/types'

const ClassNames = (...classes: ClassValue[]): string => {
    return classNames(...classes)
}

export default ClassNames
