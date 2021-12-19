/**
 * Container of All Mashines.
 *
 * @author Makhonin I.V.
 */

import React from 'react'
import { connect } from 'react-redux'

import {
    Text,
    View,

    CarPositionComposite,

    Config,
    GlobalUtil,

    Models as ModelsPlatform,
} from 'trader-diary-app'

import { Models } from 'trader-diary-app'

import * as ThunkAllMashines from '../../redux/thunk/ThunkAllMashines'
import * as ModelsAllMashines from '../../models/ModelsAllMashines'

import './ViewAllMashinesStyles.css'

type IStateProps = Models.IAllMashinesState
export type IProps = IStateProps & IDispatchProps & IOwnProps

export interface IOwnProps {
    containerName: string,
}

export interface IDispatchProps {
    callGetSprinkler: ModelsAllMashines.ICallGetSprinkler,
    callGetMashineInfoList: ModelsAllMashines.ICallGetMashineInfoList,
    performContainerInit: ModelsAllMashines.IPerformContainerInit,
}

const renderMashineCard = (mashine: Models.ISprinklerResponse, machineInfo: Models.IMachineInfoResponse,
                           index: number): React.ReactElement<Element> => {
    return (
        <View
            type={'Default'}
            classNameList={'containerCarPosition'}
            key={`key_VAM-rMC-C-${index}`}
        >
            <CarPositionComposite
                type={'Default'}
                latitude={mashine.latitude}
                longitude={mashine.longitude}
                zoom={15}
                circles={[
                    {
                        redZoneStartAngle: mashine.prohibitedAngleFrom,
                        redZoneEndAngle: mashine.prohibitedAngleTo,
                        carLineAngle: Math.round(mashine.currentAngle),
                        carLength: machineInfo.machineLength,
                        zeroLineAngle: 0,
                        northShift: machineInfo.northShift,
                    },
                ]}
                uniqueMapKey={'_unique-key-' + index}
                size={{
                    width: 412,
                    height: 412,
                }}
            />
            <Text
                type={'SubTitle'}
                color={'Black'}
                title={'Машина ' + mashine.id}
                weightType={'Bold'}
                align={'Center'}
            />
        </View>
    )
}

const ViewAllMashines = (props: IProps): React.ReactElement<View> => {
    return (
        <View
            type={'Default'}
            classNameList={'containerAllMashines'}
        >
            {
                props.machineUuidList.map((item: Models.ISprinklerResponse, index: number): React.ReactElement<Element> | null => {
                    let machineInfoObject: Models.IMachineInfoResponse | undefined =
                        props.machineInfoList.find((value: Models.IMachineInfoUuidResponse) => value.mashineUuid === item.machineUuid)
                    if ((props.machineUuidList.length !== props.machineInfoList.length) && props.machineInfoListStatus.phase !== 'Success') {
                        return null
                    }
                    return renderMashineCard(item, props.machineInfoList[index], index)
                })
            }
        </View>
    )
}

class ContainerAllMashines extends React.PureComponent<IProps> {
    setIntervalIndex: number | undefined
    isDev: boolean = Config.getIsDevelopmentMode()

    componentDidMount() {
        this.props.performContainerInit()

        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' componentDidMount')
    }

    componentDidUpdate() {
        // Method for calling some function after container updated
        if (this.setIntervalIndex === undefined) {
            this.setIntervalIndex = window.setInterval(() => {
                this.props.callGetSprinkler()
            }, 5000)
        }

        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' ComponentDidUpdate')
    }

    render() {

        GlobalUtil.checkTime.performanceCheckStart(this.props.containerName)

        const result: React.ReactElement<Element> = (
            <ViewAllMashines
                containerName={this.props.containerName}

                machineUuidList={this.props.machineUuidList}
                machineUuidListStatus={this.props.machineUuidListStatus}
                machineInfoList={this.props.machineInfoList}
                machineInfoListStatus={this.props.machineInfoListStatus}

                callGetSprinkler={this.props.callGetSprinkler}
                callGetMashineInfoList={this.props.callGetMashineInfoList}
                performContainerInit={this.props.performContainerInit}
            />
        )

        GlobalUtil.checkTime.performanceCheckStop(this.props.containerName, 100, this.isDev)

        return result
    }

    componentWillUnmount() {
        clearInterval(this.setIntervalIndex)
        GlobalUtil.logger.log(this.isDev, this.props.containerName + ' componentWillUnmount')
    }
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

const mapDispatchToProps = (dispatch: Function): IDispatchProps => {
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

export default connect(mapStateToProps, mapDispatchToProps)(ContainerAllMashines)
