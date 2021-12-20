import Models from 'trader-diary-models'

interface IStateProps {}

export interface IDispatchProps {
    callGetSprinkler: ModelsAllMashines.ICallGetSprinkler,
    callGetMashineInfoList: ModelsAllMashines.ICallGetMashineInfoList,
    performContainerInit: ModelsAllMashines.IPerformContainerInit,
}

export interface IProps extends IStateProps, IDispatchProps {
    containerName: string,
}

const mapStateToProps = (state: Models.IRootState): IStateProps => {
    const allMashinesState: Models.IAllMashinesState = ThunkAllMashines.getInstanceReducerState(state)

    return {
        /** AllMashines own state - START */
        machineUuidList: allMashinesState.machineUuidList,
        machineUuidListStatus: allMashinesState.machineUuidListStatus,
        machineInfoList: allMashinesState.machineInfoList,
        machineInfoListStatus: allMashinesState.machineInfoListStatus,
        /** AllMashines own state - END */
    }
}

const mapDispatchToProps = (dispatch: CallableFunction): IDispatchProps => {
    return {
        performContainerInit: (): void => {
            dispatch(ThunkAllMashines.performContainerInit())
        },
        callGetSprinkler: (): void => {
            dispatch(ThunkAllMashines.callGetSprinkler())
        },
        callGetMashineInfoList: (): void => {
            dispatch(ThunkAllMashines.callGetMashineInfoList())
        }
    }
}