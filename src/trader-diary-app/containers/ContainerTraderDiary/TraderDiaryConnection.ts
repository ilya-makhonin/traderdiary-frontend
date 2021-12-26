import { Models } from 'trader-diary-models'

import { State } from 'trader-diary-app'

export interface IStateProps {
    // FIXME - hide tslint error
    [key: string]: string,
}

export interface IProps extends IStateProps {
    containerName: string,
}

export const mapStateToProps = (state: State.IRootState): IStateProps => {
    return {}
}

export const mapDispatchToProps = (dispatch: Function): any => {
    return {}
}
