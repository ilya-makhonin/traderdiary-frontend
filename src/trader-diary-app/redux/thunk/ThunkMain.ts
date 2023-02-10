/**
 * Thunk of Main container.
 *
 * @author Makhonin I.V.
 */

import {
    Config,
    GlobalUtil,
} from 'trader-diary-app'

import { Enums } from 'trader-diary-enums'
import { Models } from 'trader-diary-models'
import { Service } from 'trader-diary-service'
import { Schemes } from 'trader-diary-schemes'
import { State } from 'trader-diary-app'

import { defaultValues } from '../../common/DefaultValues'

import * as Converters from '../../modules/Converters'

import * as actionMain from '../action/ActionMain'

import * as util from '../../common/Util'

import * as MainMock from '../../mock/MockMain'
import * as FileMock from '../../mock/MockFile'

const isMockEnabled: boolean = Config.getIsMockEnabled().isEnabledMainMock

export const getInstanceReducerState = (state: State.IRootState): State.IMainState => {
    return state.reducerMain
}

export const performInputMainGoal = (goal: string | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputMainGoal before execute code. */
    /* END - Container Main thunk performInputMainGoal before execute code. */

    dispatch(actionMain.performInputMainGoal(goal))

    /* START - Container Main thunk performInputMainGoal after execute code. */
    /* END - Container Main thunk performInputMainGoal after execute code. */

}

export const performInputMainImage = (image: File | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputMainImage before execute code. */
    /* END - Container Main thunk performInputMainImage before execute code. */

    dispatch(actionMain.performInputMainImage(image))

    /* START - Container Main thunk performInputMainImage after execute code. */
    /* END - Container Main thunk performInputMainImage after execute code. */

}

export const performInputNewBillName = (newBill: string) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputNewBillName before execute code. */
    /* END - Container Main thunk performInputNewBillName before execute code. */

    dispatch(actionMain.performInputNewBillName(newBill))

    /* START - Container Main thunk performInputNewBillName after execute code. */
    /* END - Container Main thunk performInputNewBillName after execute code. */

}

export const performInputBillNameEdit = (newBill: Models.IBillNameEdit | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputBillNameEdit before execute code. */
    /* END - Container Main thunk performInputBillNameEdit before execute code. */

    dispatch(actionMain.performInputBillNameEdit(newBill))

    /* START - Container Main thunk performInputBillNameEdit after execute code. */
    {
        dispatch(callPutBillUpdate())
    }
    /* END - Container Main thunk performInputBillNameEdit after execute code. */

}

export const performInputMainGoalEditOn = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputMainGoalEditOn before execute code. */
    /* END - Container Main thunk performInputMainGoalEditOn before execute code. */

    dispatch(actionMain.performInputMainGoalEditOn())

    /* START - Container Main thunk performInputMainGoalEditOn after execute code. */
    /* END - Container Main thunk performInputMainGoalEditOn after execute code. */

}

export const performInputMainGoalEditOff = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputMainGoalEditOff before execute code. */
    /* END - Container Main thunk performInputMainGoalEditOff before execute code. */

    dispatch(actionMain.performInputMainGoalEditOff())

    /* START - Container Main thunk performInputMainGoalEditOff after execute code. */
    if (
        !reducerState.inputMainImage &&
        reducerState.primaryTarget.data &&
        reducerState.inputMainGoal === reducerState.primaryTarget.data.title
    ) {
        return
    }

    if (reducerState.inputMainImage) {
        dispatch(callPostFileUpload())
    } else {
        dispatch(callPostPrimaryTargetCreate())
    }
    /* END - Container Main thunk performInputMainGoalEditOff after execute code. */

}

export const performInputNewBillOn = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputNewBillOn before execute code. */
    /* END - Container Main thunk performInputNewBillOn before execute code. */

    dispatch(actionMain.performInputNewBillOn())

    /* START - Container Main thunk performInputNewBillOn after execute code. */
    /* END - Container Main thunk performInputNewBillOn after execute code. */

}

export const performInputNewBillOff = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputNewBillOff before execute code. */
    /* END - Container Main thunk performInputNewBillOff before execute code. */

    dispatch(actionMain.performInputNewBillOff())

    /* START - Container Main thunk performInputNewBillOff after execute code. */
    {
        dispatch(callPostBillCreate())
    }
    /* END - Container Main thunk performInputNewBillOff after execute code. */

}

export const performInputBillDelete = (inputBillDelete: string | null) => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performInputBillDelete before execute code. */
    /* END - Container Main thunk performInputBillDelete before execute code. */

    dispatch(actionMain.performInputBillDelete(inputBillDelete))

    /* START - Container Main thunk performInputBillDelete after execute code. */
    if (inputBillDelete && inputBillDelete.length) {
        dispatch(callDeleteBillDelete())
    }
    /* END - Container Main thunk performInputBillDelete after execute code. */

}

export const callGetPrimaryTarget = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callGetPrimaryTarget before execute code. */
    /* END - Container Watch thunk callGetPrimaryTarget before execute code. */

    dispatch(actionMain.callGetPrimaryTarget())

    /* START - Container Watch thunk callGetPrimaryTarget after execute code. */
    util.call<
        void,
        Schemes.ICallGetTargetPrimaryRequest,
        Schemes.ICallGetTargetPrimaryResponse,
        Service.IPrimaryTargetResponse
    >({
        urlCall: util.urlConfig.primaryTarget.callGetTargetPrimary(),
        converterResponse: Converters.ConverterPrimaryTargetResponse,
        onSuccess: (response: Models.IResponseData<Service.IPrimaryTargetResponse>) => {
            if (response.data) {
                dispatch(actionMain.callGetPrimaryTargetSuccess(response.data))
                dispatch(performInputMainGoal(response.data.title))
            } else {
                dispatch(actionMain.callGetPrimaryTargetFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionMain.callGetPrimaryTargetFailure(error))
        },
        onResponseMock: MainMock.callGetPrimaryTargetMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callGetPrimaryTarget after execute code. */

}

export const callPostPrimaryTargetCreate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callPostPrimaryTargetCreate before execute code. */
    if (!reducerState.primaryTarget.data) {
        return
    }
    /* END - Container Watch thunk callPostPrimaryTargetCreate before execute code. */

    dispatch(actionMain.callPostPrimaryTargetCreate())

    /* START - Container Watch thunk callPostPrimaryTargetCreate after execute code. */
    util.call<
        Service.IPrimaryTargetRequest,
        Schemes.ICallPostTargetPrimaryRequest,
        Schemes.ICallPostTargetPrimaryResponse,
        Service.IPrimaryTargetResponse
    >({
        dataRequest: {
            title: reducerState.inputMainGoal
                ? reducerState.inputMainGoal
                : reducerState.primaryTarget.data.title,
            imageId: reducerState.fileCreate.data && reducerState.fileCreate.data.id
                ? reducerState.fileCreate.data.id
                : reducerState.primaryTarget.data.imageId,
        },
        converterRequest: Converters.ConvertePrimaryTargetCreateRequest,
        urlCall: util.urlConfig.primaryTarget.callPostTargetPrimary(),
        converterResponse: Converters.ConverterPrimaryTargetResponse,
        onSuccess: (response: Models.IResponseData<Service.IPrimaryTargetResponse>) => {
            if (response.data) {
                dispatch(actionMain.callPostPrimaryTargetCreateSuccess(response.data))
                dispatch(callGetPrimaryTarget())
            } else {
                dispatch(actionMain.callPostPrimaryTargetCreateFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionMain.callPostPrimaryTargetCreateFailure(error))
        },
        onResponseMock: MainMock.callPostPrimaryTargetCreateMock,
        isMockEnabled: isMockEnabled,
    })

    {
        dispatch(performInputMainImage(null))
    }
    /* END - Container Watch thunk callPostPrimaryTargetCreate after execute code. */

}

export const callGetBillList = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callGetBillList before execute code. */
    /* END - Container Watch thunk callGetBillList before execute code. */

    dispatch(actionMain.callGetBillList())

    /* START - Container Watch thunk callGetBillList after execute code. */
    util.call<
        void,
        Schemes.ICallGetAccountListRequest,
        Schemes.ICallGetAccountListResponse,
        Service.IBillListResponse
    >({
        urlCall: util.urlConfig.accounts.callGetAccountList(),
        converterResponse: Converters.ConverterBillListResponse,
        onSuccess: (response: Models.IResponseData<Service.IBillListResponse>) => {
            if (response.data) {
                dispatch(actionMain.callGetBillListSuccess(response.data))
            } else {
                dispatch(actionMain.callGetBillListFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionMain.callGetBillListFailure(error))
        },
        onResponseMock: MainMock.callGetBillListMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callGetBillList after execute code. */

}

export const callPostBillCreate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callPostBillCreate before execute code. */
    if (!reducerState.inputNewBillName) {
        return
    }
    /* END - Container Watch thunk callPostBillCreate before execute code. */

    dispatch(actionMain.callPostBillCreate())

    /* START - Container Watch thunk callPostBillCreate after execute code. */
    util.call<
        Service.IBillRequest,
        Schemes.ICallPostAccountRequest,
        Schemes.ICallPostAccountResponse,
        Service.IBillItemResponse
    >({
        dataRequest: {
            title: reducerState.inputNewBillName,
        },
        converterRequest: Converters.ConverterBillRequest,
        urlCall: util.urlConfig.accounts.callPostAccount(),
        converterResponse: Converters.ConverterBillItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IBillItemResponse>) => {
            if (response.data) {
                dispatch(actionMain.callPostBillCreateSuccess(response.data))
                dispatch(callGetBillList())
            } else {
                dispatch(actionMain.callPostBillCreateFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionMain.callPostBillCreateFailure(error))
        },
        onResponseMock: MainMock.callPostBillCreateMock,
        isMockEnabled: isMockEnabled,
    })

    {
        dispatch(performInputNewBillName(''))
    }
    /* END - Container Watch thunk callPostBillCreate after execute code. */

}

export const callGetBillItem = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callGetBillItem before execute code. */
    /* END - Container Watch thunk callGetBillItem before execute code. */

    dispatch(actionMain.callGetBillItem())

    /* START - Container Watch thunk callGetBillItem after execute code. */
    util.call<
        void,
        Schemes.ICallGetAccountRequest,
        Schemes.ICallGetAccountResponse,
        Service.IBillItemResponse
    >({
        urlCall: util.urlConfig.accounts.callGetAccount(''),
        converterResponse: Converters.ConverterBillItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IBillItemResponse>) => {
            if (response.data) {
                dispatch(actionMain.callGetBillItemSuccess(response.data))
            } else {
                dispatch(actionMain.callGetBillItemFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionMain.callGetBillItemFailure(error))
        },
        onResponseMock: MainMock.callGetBillItemMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callGetBillItem after execute code. */

}

export const callPutBillUpdate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callPutBillUpdate before execute code. */
    if (!reducerState.inputBillNameEdit) {
        return
    }
    /* END - Container Watch thunk callPutBillUpdate before execute code. */

    dispatch(actionMain.callPutBillUpdate())

    /* START - Container Watch thunk callPutBillUpdate after execute code. */
    util.call<
        Service.IBillRequest,
        Schemes.ICallPutAccountRequest,
        Schemes.ICallPutAccountResponse,
        Service.IBillItemResponse
    >({
        dataRequest: {
            title: reducerState.inputBillNameEdit.title,
        },
        converterRequest: Converters.ConverterBillRequest,
        urlCall: util.urlConfig.accounts.callPutAccount(reducerState.inputBillNameEdit.id),
        converterResponse: Converters.ConverterBillItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IBillItemResponse>) => {
            if (response.data) {
                dispatch(actionMain.callPutBillUpdateSuccess(response.data))
                dispatch(callGetBillList())
            } else {
                dispatch(actionMain.callPutBillUpdateFailure(util.noDataError))
            }

            dispatch(performInputBillNameEdit(null))
        },
        onError: (error: Service.IError) => {
            dispatch(actionMain.callPutBillUpdateFailure(error))
        },
        onResponseMock: MainMock.callPutBillUpdateMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callPutBillUpdate after execute code. */

}

export const callDeleteBillDelete = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callDeleteBillDelete before execute code. */
    if (!reducerState.inputBillDelete) {
        return
    }
    /* END - Container Watch thunk callDeleteBillDelete before execute code. */

    dispatch(actionMain.callDeleteBillDelete())

    /* START - Container Watch thunk callDeleteBillDelete after execute code. */
    util.call<
        void,
        Schemes.ICallDeleteAccountRequest,
        Schemes.ICallDeleteAccountResponse,
        Service.IBillItemResponse
    >({
        urlCall: util.urlConfig.accounts.callDeleteAccount(reducerState.inputBillDelete),
        converterResponse: Converters.ConverterBillItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IBillItemResponse>) => {
            if (response.data) {
                dispatch(actionMain.callDeleteBillDeleteSuccess(response.data))
                dispatch(callGetBillList())
            } else {
                dispatch(actionMain.callDeleteBillDeleteFailure(util.noDataError))
            }

            dispatch(performInputBillDelete(null))
        },
        onError: (error: Service.IError) => {
            dispatch(actionMain.callDeleteBillDeleteFailure(error))
        },
        onResponseMock: MainMock.callDeleteBillDeleteMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callDeleteBillDelete after execute code. */

}

export const callGetFile = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callGetFile before execute code. */
    /* END - Container Watch thunk callGetFile before execute code. */

    dispatch(actionMain.callGetFile())

    /* START - Container Watch thunk callGetFile after execute code. */
    util.call<
        void,
        Schemes.ICallGetFileRequest,
        Schemes.ICallGetFileResponse,
        any
    >({
        urlCall: util.urlConfig.file.callGetFile(''),
        converterResponse: Converters.ConverterFileResponse,
        onSuccess: (response: Models.IResponseData<any>) => {
            if (response.data) {
                dispatch(actionMain.callGetFileSuccess(response.data))
            } else {
                dispatch(actionMain.callGetFileFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionMain.callGetFileFailure(error))
        },
        onResponseMock: FileMock.callGetFileMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callGetFile after execute code. */

}

export const callPostFileUpload = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callPostFileUpload before execute code. */
    if (!reducerState.inputMainImage) {
        return
    }
    /* END - Container Watch thunk callPostFileUpload before execute code. */

    dispatch(actionMain.callPostFileUpload())

    /* START - Container Watch thunk callPostFileUpload after execute code. */
    util.call<
        Service.IFileRequest,
        Schemes.ICallPostFileRequest,
        Schemes.ICallPostFileResponse,
        Service.IFileInfoResponse
    >({
        dataRequest: {
            file: reducerState.inputMainImage,
        },
        converterRequest: Converters.ConverterFileRequest,
        urlCall: util.urlConfig.file.callPostFile(),
        converterResponse: Converters.ConverterFileItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IFileInfoResponse>) => {
            if (response.data) {
                dispatch(actionMain.callPostFileUploadSuccess(response.data))
                dispatch(callPostPrimaryTargetCreate())
                dispatch(callDeleteFileDelete())
            } else {
                dispatch(actionMain.callPostFileUploadFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionMain.callPostFileUploadFailure(error))
        },
        onResponseMock: FileMock.callPostFileUploadMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callPostFileUpload after execute code. */

}

export const callGetFileInfo = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callGetFileInfo before execute code. */
    /* END - Container Watch thunk callGetFileInfo before execute code. */

    dispatch(actionMain.callGetFileInfo())

    /* START - Container Watch thunk callGetFileInfo after execute code. */
    util.call<
        void,
        Schemes.ICallGetFileInfoRequest,
        Schemes.ICallGetFileInfoResponse,
        Service.IFileInfoResponse
    >({
        urlCall: util.urlConfig.file.callGetFileInfo(''),
        converterResponse: Converters.ConverterFileItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IFileInfoResponse>) => {
            if (response.data) {
                dispatch(actionMain.callGetFileInfoSuccess(response.data))
            } else {
                dispatch(actionMain.callGetFileInfoFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionMain.callGetFileInfoFailure(error))
        },
        onResponseMock: FileMock.callGetFileInfoMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callGetFileInfo after execute code. */

}

export const callPutFileUpdate = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callPutFileUpdate before execute code. */
    /* END - Container Watch thunk callPutFileUpdate before execute code. */

    dispatch(actionMain.callPutFileUpdate())

    /* START - Container Watch thunk callPutFileUpdate after execute code. */
    util.call<
        Service.IFileUpdateRequest,
        Schemes.ICallPutFileRequest,
        Schemes.ICallPutFileResponse,
        Service.IFileInfoResponse
    >({
        urlCall: util.urlConfig.file.callPutFile(''),
        converterResponse: Converters.ConverterFileItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IFileInfoResponse>) => {
            if (response.data) {
                dispatch(actionMain.callPutFileUpdateSuccess(response.data))
            } else {
                dispatch(actionMain.callPutFileUpdateFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionMain.callPutFileUpdateFailure(error))
        },
        onResponseMock: FileMock.callPutFileUpdateMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callPutFileUpdate after execute code. */

}

export const callDeleteFileDelete = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Watch thunk callDeleteFileDelete before execute code. */
    if (!reducerState.primaryTarget.data) {
        return
    }
    /* END - Container Watch thunk callDeleteFileDelete before execute code. */

    dispatch(actionMain.callDeleteFileDelete())

    /* START - Container Watch thunk callDeleteFileDelete after execute code. */
    util.call<
        void,
        Schemes.ICallDeleteFileRequest,
        Schemes.ICallDeleteFileResponse,
        Service.IFileInfoResponse
    >({
        urlCall: util.urlConfig.file.callDeleteFile(reducerState.primaryTarget.data.imageId),
        converterResponse: Converters.ConverterFileItemResponse,
        onSuccess: (response: Models.IResponseData<Service.IFileInfoResponse>) => {
            if (response.data) {
                dispatch(actionMain.callDeleteFileDeleteSuccess(response.data))
            } else {
                dispatch(actionMain.callDeleteFileDeleteFailure(util.noDataError))
            }
        },
        onError: (error: Service.IError) => {
            dispatch(actionMain.callDeleteFileDeleteFailure(error))
        },
        onResponseMock: FileMock.callDeleteFileDeleteMock,
        isMockEnabled: isMockEnabled,
    })
    /* END - Container Watch thunk callDeleteFileDelete after execute code. */

}

export const performContainerInit = () => (dispatch: Function, getState: () => State.IRootState): void => {
    let state = getState()
    let reducerState = getInstanceReducerState(state)

    /* START - Container Main thunk performContainerInit before execute code. */
    /* END - Container Main thunk performContainerInit before execute code. */

    dispatch(actionMain.performContainerInit())

    /* START - Container Main thunk performContainerInit after execute code. */
    {
        dispatch(callGetPrimaryTarget())
        dispatch(callGetBillList())
    }
    /* END - Container Main thunk performContainerInit after execute code. */

}
