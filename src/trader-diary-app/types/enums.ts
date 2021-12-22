declare module 'trader-diary-enums' {
    export namespace Enums {
        export type RequestMethodType = (
            | 'GET'
            | 'POST'
            | 'DELETE'
        )

        export type OffsetDirectionType = (
            | 'Forward'
            | 'Back'
        )

        export type ErrorType = (
            | 'WrongJWTToken'
            | 'PermissionDenied'
            | 'ValuesNotFound'
            | 'ValidationError'
            | 'UnknownError'
        )

        export type StatusType = (
            | 'InProgress'
            | 'Success'
            | 'Failure'
            | 'Never'
        )

        export type EnveromentType = (
            | 'Development'
            | 'Production'
            | 'Testing'
        )

        export type ColorType = (
            | 'White'
            | 'Black'
            | 'Denim'
            | 'Cobalt'
            | 'Navy'
        )

        export type CheckboxType = (
            | 'Default'
        )

        export type IconType = (
            | 'CheckboxOn'
            | 'CheckboxOff'
        )

        export type IconSizeType = (
            | 'ExtraSmall'
            | 'Small'
            /** Add size type for Icon component */
            | 'Large'
            | 'ExtraLarge'
            | 'Loader'
            | 'Regular'
            | 'FullScreen'
        )
    }
}
