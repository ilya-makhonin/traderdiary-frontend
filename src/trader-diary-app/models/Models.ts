/**
 * Models for all containers.
 *
 * @author Makhonin I.V.
 * @see
 */

import Enums from 'trader-diary-enums'
import Models from 'trader-diary-models'

/* START - Additional imports for mobile application. */

/* END - Additional imports for mobile application. */

export class DefaultValues {
    boolean: boolean = false
    number: number = 0
    string: string = ''

    /** Models - START */

    Error: Models.IError = {
        type: 'UnknownError',
        message: this.string,
        code: this.number,
    }

    ServiceStatus: Models.IServiceStatus<null> = {
        phase: 'Never',
        error: null,
        date: null,
        data: null
    }

    /** Models - END */
}

export const defaultValues = new DefaultValues()
