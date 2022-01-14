import React from 'react'
import {PieChart} from 'react-minimal-pie-chart'

import { Text } from 'trader-diary-app'
import {formatDataDiagram, getTotalValue} from '../../../common/Util'

import { Models } from 'trader-diary-models'
import DiagramStyles from './DiagramStyles'

const defaultLabelStyle = {
    fontSize: '5px',
    fill: 'white'
}

const segmentStyle = {
}

const renderDefault = (props: Models.IDiagramProps): React.ReactElement<Models.IDiagramProps> => {
    const classes = DiagramStyles()

    let i = 0
    let totalValue = getTotalValue(props.data)
    let valuePassed = 0
    let formattedData = formatDataDiagram(props)
    return <div className={classes.diagram}>
        <div className={classes.chart}>
            {formattedData.map((data) => {
                i += 1
                valuePassed += data.value
                return <div className={classes.chartSegment}>
                    <PieChart
                        data={[{value: data.value, color: data.color}]}
                        label={({ dataEntry }) => Math.round(dataEntry.percentage) + '%'}
                        labelStyle={defaultLabelStyle}
                        segmentsStyle={segmentStyle}
                        startAngle={-90 - 360 * (valuePassed - data.value) / totalValue}
                        totalValue={totalValue}
                        radius={PieChart.defaultProps.radius - 5 * (props.data.length - i )}
                        lengthAngle={-360}
                    />
                </div>
            })}
        </div>
        <div className={classes.legend}>
            {formattedData.reverse().map((value) => {
                return <div className={classes.legendRow}>
                    <img className={classes.legendSquare} style={{backgroundColor: value.color}}/>
                    <Text
                    type={'Roboto'}
                    sizeType={'Title'}
                    weightType={'Regular'}
                    color={'Black'}
                    whiteSpace={'Normal'}
                    title={value.title}
                    />
                </div>
            })}
        </div>
    </div>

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

export default Diagram
