import React from 'react'
import { PieChart } from 'react-minimal-pie-chart'

import { Text } from 'trader-diary-app'
import {
    formatDataDiagram,
    getTotalValue,
} from '../../../common/Util'

import { Models } from 'trader-diary-models'
import DiagramStyles from './DiagramStyles'
import { defaultLabelStyle } from './DiagramStyles'

const renderDefault = (props: Models.IDiagramProps): React.ReactElement<Models.IDiagramProps> => {
    const classes = DiagramStyles()

    let totalValue: number = getTotalValue(props.dataList)
    let valuePassed: number = 0
    let formattedDataList: Models.IDiagramDataFormatted[] = formatDataDiagram(props.dataList)

    return (
        <div className={classes.diagram}>
            <div className={classes.chart}>
                {
                    formattedDataList.map((data: Models.IDiagramDataFormatted, index: number): React.ReactElement => {
                        const key = JSON.stringify(data)
                        valuePassed += data.value

                        return (
                            <div
                                className={classes.chartSegment}
                                key={`Diagram-renderDefault-${key}-PieContainer-${index}`}
                            >
                                <PieChart
                                    data={[ { value: data.value, color: data.color } ]}
                                    label={({ dataEntry }) => Math.round(dataEntry.percentage) + '%'}
                                    labelStyle={defaultLabelStyle}
                                    startAngle={-90 - 360 * (valuePassed - data.value) / totalValue}
                                    totalValue={totalValue}
                                    radius={PieChart.defaultProps.radius - 5 * (props.dataList.length - (index + 1))}
                                    lengthAngle={-360}
                                    key={`Diagram-renderDefault-${key}-Pie-${index}`}
                                />
                            </div>
                        )
                    })
                }
            </div>
            <div className={classes.legend}>
                {
                    formattedDataList.slice().reverse().map((value: Models.IDiagramDataFormatted, index: number): React.ReactElement => {
                        const key = JSON.stringify(value)

                        return (
                            <div
                                className={classes.legendRow}
                                key={`Diagram-renderDefault-${key}-LegendContainer-${index}`}
                            >
                                <div
                                    className={classes.legendSquare}
                                    style={{backgroundColor: value.color}}
                                    key={`Diagram-renderDefault-${key}-LegendPoint-${index}`}
                                />
                                <Text
                                    type={'Roboto'}
                                    sizeType={'Title'}
                                    weightType={'Regular'}
                                    color={'Black'}
                                    whiteSpace={'Normal'}
                                    title={value.title}
                                    key={`Diagram-renderDefault-${key}-Legend-${index}`}
                                />
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

const Diagram: React.FunctionComponent<Models.IDiagramProps> = (props: Models.IDiagramProps): React.ReactElement<Models.IDiagramProps> => {
    switch (props.type) {
        case 'Default': {
            return renderDefault(props)
        }
        default: {
            return renderDefault(props)
        }
    }
}

export default React.memo(Diagram)
