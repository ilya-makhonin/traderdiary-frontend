import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

export interface IStateProps {}

export interface IProps extends IStateProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    return {}
}

export const mapDispatchToProps = (dispatch: Function): any => {
    return {}
}
