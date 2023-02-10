import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'
import { State } from 'trader-diary-app'

import * as ThunkLibrary from '../../redux/thunk/ThunkLibrary'
import * as ThunkAuthorization from '../../redux/thunk/ThunkAuthorization'

import * as ModelsLibrary from '../../models/ModelsLibrary'
import * as ModelsAuthorization from '../../models/ModelsAuthorization'

interface IStateProps extends State.ILibraryState {
    test: string
}

export interface IDispatchProps {
    performInputLibraryRow: ModelsLibrary.IPerformInputLibraryRow,
    performLibraryTotalData: ModelsLibrary.IPerformLibraryTotalData,
    performLibraryTotalDataReset: ModelsLibrary.IPerformLibraryTotalDataReset,
    performLibraryTotalDataCreate: ModelsLibrary.IPerformLibraryTotalDataCreate,
    performLibraryTotalDataUpdate: ModelsLibrary.IPerformLibraryTotalDataUpdate,
    performLibraryTotalDataDelete: ModelsLibrary.IPerformLibraryTotalDataDelete,
    callGetLibraryList: ModelsLibrary.ICallGetLibraryList,
    callPostBookCreate: ModelsLibrary.ICallPostBookCreate,
    callGetBookItem: ModelsLibrary.ICallGetBookItem,
    callPutBookUpdate: ModelsLibrary.ICallPutBookUpdate,
    callDeleteBookDelete: ModelsLibrary.ICallDeleteBookDelete,
    callPutBookMarkRead: ModelsLibrary.ICallPutBookMarkRead,
    performContainerInit: ModelsLibrary.IPerformContainerInit,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    const libraryState: State.ILibraryState = ThunkLibrary.getInstanceReducerState(state)

    return {
        /** Library own state - START */
        inputLibraryRow: libraryState.inputLibraryRow,
        libraryTotalData: libraryState.libraryTotalData,
        libraryList: libraryState.libraryList,
        bookCreate: libraryState.bookCreate,
        bookItem: libraryState.bookItem,
        bookUpdate: libraryState.bookUpdate,
        bookDelete: libraryState.bookDelete,
        bookMarkRead: libraryState.bookMarkRead,
        /** Library own state - END */
        test: '',
    }
}

export const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        performInputLibraryRow: (inputLibraryRow: Models.ILibraryOnChangeData | null): void => {
            dispatch(ThunkLibrary.performInputLibraryRow(inputLibraryRow))
        },
        performLibraryTotalData: (newLibraryTotalData: Service.ILibraryListResponse | null): void => {
            dispatch(ThunkLibrary.performLibraryTotalData(newLibraryTotalData))
        },
        performLibraryTotalDataReset: (): void => {
            dispatch(ThunkLibrary.performLibraryTotalDataReset())
        },
        performLibraryTotalDataCreate: (newLibraryTotalDataCreate: Service.ILibraryListResponseItem | null): void => {
            dispatch(ThunkLibrary.performLibraryTotalDataCreate(newLibraryTotalDataCreate))
        },
        performLibraryTotalDataUpdate: (newLibraryTotalDataUpdate: Service.ILibraryListResponseItem | null): void => {
            dispatch(ThunkLibrary.performLibraryTotalDataUpdate(newLibraryTotalDataUpdate))
        },
        performLibraryTotalDataDelete: (newLibraryTotalDataDelete: Service.ILibraryListResponseItem | null): void => {
            dispatch(ThunkLibrary.performLibraryTotalDataDelete(newLibraryTotalDataDelete))
        },
        callGetLibraryList: (): void => {
            dispatch(ThunkLibrary.callGetLibraryList())
        },
        callPostBookCreate: (): void => {
            dispatch(ThunkLibrary.callPostBookCreate())
        },
        callGetBookItem: (): void => {
            dispatch(ThunkLibrary.callGetBookItem())
        },
        callPutBookUpdate: (): void => {
            dispatch(ThunkLibrary.callPutBookUpdate())
        },
        callDeleteBookDelete: (): void => {
            dispatch(ThunkLibrary.callDeleteBookDelete())
        },
        callPutBookMarkRead: (): void => {
            dispatch(ThunkLibrary.callPutBookMarkRead())
        },
        performContainerInit: (): void => {
            dispatch(ThunkLibrary.performContainerInit())
        },
    }
}
