import React from 'react'

import { Models } from 'trader-diary-models'

import { Story } from '@storybook/react'

import { defaultValues } from '../../common/DefaultValues'
import Popover from '../shared/Popover/Popover'

import Button from '../shared/Button/Button'
import Icon from '../shared/Icon/Icon'
import TextEditor from '../shared/TextEditor/TextEditor'

export default { title: 'Popover' }

export const PopoverMock: Story<Models.IPopoverProps> = (args: Models.IPopoverProps): React.ReactElement<Element> => {
    const [state, setState] = React.useState(false)

    return (
        <div
            style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
            }}
        >
            <Popover
                {...args}
                isOpen={state}
                onTapTarget={() => setState(true)}
                onTapLayout={() => {
                    setState(false)
                }}
                target={
                    <Button
                        type={'Icon'}
                        isEnabled={true}
                        isLoading={false}
                        onClick={() => null}
                    >
                        <Icon
                            type={'GreenCheck'}
                            size={'ExtraLarge'}
                        />
                    </Button>
                }
            >
                <div
                    style={{
                        width: 500,
                    }}
                >
                    <TextEditor
                        type={'Default'}
                        onClickSave={() => null}
                        onClickClose={() => null}
                    />
                </div>
            </Popover>
        </div>
    )
}

PopoverMock.args = {
    type: 'Default',
    target: null,
    children: null,
    isOpen: false,
    onTapTarget: () => null,
}

PopoverMock.argTypes = {
    type: {
        control: {
            type: 'select',
            options: [],
        },
        defaultValue: 'Default',
    },
}
