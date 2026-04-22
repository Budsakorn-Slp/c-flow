import React from 'react';
import Stepper from './stepper';
import CommentFlow from './commentFlow';
class TabFlow extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            activeTab: 1
        };
    }
    onSendComment = (messageInput) => {
        this.props.onSendComment(messageInput);
    };
    render() {
        const { header, datas } = this.props;
        const { activeTab } = this.state;
        return (
            <React.Fragment>
                <div className="w-full">
                    <div className="flex items-center">
                        {header.length > 0 &&
                            header.map((h) => {
                                return (
                                    <div className="mb-4 border-b border-gray-200">
                                        <ul className="flex flex-wrap -mb-px text-sm font-medium text-center">
                                            <li onClick={() => this.setState({ activeTab: h.tab })}>
                                                <div
                                                    className={`${
                                                        activeTab === h.tab ? 'border-b-2 border-slate-700 text-slate-700' : ''
                                                    } inline-block p-4  rounded-t-sm text-gray-500 text-2xl font-semibold cursor-pointer hover:text-slate-700  hover:bg-slate-100`}
                                                >
                                                    {h.nameEN}
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                );
                            })}
                    </div>
                    {activeTab === 1 && <Stepper stepFlow={datas.approveFlow} type="approval" />}
                    {activeTab === 2 && <Stepper stepFlow={datas.actionLog} type="actionLog" />}
                    {activeTab === 3 && <CommentFlow onSendComment={this.onSendComment} massage={datas.message} type="massage" />}
                </div>
            </React.Fragment>
        );
    }
}

TabFlow.default = {};
export default TabFlow;
