import React from 'react'

import Checkbox from '../shared/Checkbox/Checkbox'

export default { title: 'Checkbox' }

interface IState {
    isSelected: boolean,
}

export const CheckboxMock: React.FunctionComponent = (): React.ReactElement<Element> => {
    const [state, setState] = React.useState<IState>({
        isSelected: false
    })

    return (
        <div
            style={{
                width: '100%',
                boxSizing: 'border-box',
                paddingTop: 10,
                paddingLeft: 20,
            }}
        >
            <Checkbox
                type={'Default'}
                isEnabled={true}
                isSelected={state.isSelected}
                onTap={(isSelected: boolean): void => setState({ isSelected: !isSelected })}
            />
        </div>
    )
}
