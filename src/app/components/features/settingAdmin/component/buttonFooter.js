import React from 'react'
import { translate } from 'react-switch-lang'
import TrueActionButton from '../../share/button/trueActionButton';
import FalseActionButton from '../../share/button/falseActionButton';

class ButtonFooter extends React.Component {

    render() {
        const { isView, submitData, conditionCheck, backFn } = this.props
        return (
            <React.Fragment>
                <div className="flex justify-center">
                    {
                        !isView && (
                            <TrueActionButton
                                submitData={submitData}
                                valueCheckButton={conditionCheck}
                            />
                        )
                    }
                    <FalseActionButton backFn={backFn} />
                </div>
            </React.Fragment >
        )
    }
}

ButtonFooter.defaultProps = {
    isView: false,
    submitData: false,
    conditionCheck: false,
    backFn: false
}

export default translate(ButtonFooter)


