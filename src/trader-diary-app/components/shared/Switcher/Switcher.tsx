import React from 'react'

import { GlobalUtil } from 'trader-diary-app'

import { Models } from 'trader-diary-models'

import './SwitcherStyles.scss'

const ToggleSwitch: React.FunctionComponent<Models.ISwitcherProps> =
(props: Models.ISwitcherProps): React.ReactElement<Models.ISwitcherProps> => {
    return (
        <div className={
            GlobalUtil.classNames(
                'toggle-switch',
                props.type === 'Small'
                    ? 'small-switch'
                    : null,
            )
        }>
            <input
                type={'checkbox'}
                className={'toggle-switch-checkbox'}
                id={props.id}
                checked={props.isChecked}
                onChange={(e) => props.onChange(e.target.checked)}
                disabled={!props.isEnabled}
            />
            {props.id ? (
                <label
                  className={'toggle-switch-label'}
                  tabIndex={!props.isEnabled ? -1 : 1}
                  htmlFor={props.id}
                >
                    <span
                        className={
                            !props.isEnabled
                                ? 'toggle-switch-inner toggle-switch-disabled'
                                : 'toggle-switch-inner'
                        }
                        data-yes={'Yes'}
                        data-no={'No'}
                        tabIndex={-1}
                    />
                    <span
                        className={
                            !props.isEnabled
                                ? 'toggle-switch-switch toggle-switch-disabled'
                                : 'toggle-switch-switch'
                        }
                        tabIndex={-1}
                    />
                </label>
            ) : null}
        </div>
    )
}

export default ToggleSwitch
