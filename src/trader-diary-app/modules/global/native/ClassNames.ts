import cn from 'classnames'
import { ClassValue } from 'classnames/types'

const classNames = (...classes: ClassValue[]): string => {
    return cn(...classes)
}

export default classNames
