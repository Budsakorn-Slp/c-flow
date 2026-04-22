import React from 'react';
import { translate } from 'react-switch-lang';
import GuideLineView from '../views/guideLineView';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import { compose, lifecycle } from 'recompose';
import { getAllDomain, changeStatusExpire } from '../../../../redux/actions/domain';
import { getLoading } from '../../../../redux/selectors/selectorCallAPI';
class guideLine extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            arrayTest: [
                {
                    name: 'arr1'
                },
                {
                    name: 'arr2'
                },

                {
                    name: 'arr3'
                },

                {
                    name: 'arr4'
                },

                {
                    name: 'arr5'
                }
            ],
            arrayTestList: [
                {
                    title: 'Manager is unable to work (22-23 Nov. 2023)',
                    date: '',
                    department: 'It'
                },
                {
                    title: 'boku ga kira da',
                    date: '',
                    department: 'HR'
                },
                {
                    title: 'only man within this sky is me',
                    date: '',
                    department: 'Engineer'
                },
                {
                    title: 'love or lie',
                    date: '',
                    department: 'sale'
                },
                {
                    title: 'live is shot',
                    date: '',
                    department: 'manager'
                },
                {
                    title: 'i am bat man',
                    date: '',
                    department: 'maid'
                },
                {
                    title: 'Manager is unable to work (22-23 Nov. 2023)',
                    date: '',
                    department: 'It'
                },
                {
                    title: 'boku ga kira da',
                    date: '',
                    department: 'HR'
                },
                {
                    title: 'only man within this sky is me',
                    date: '',
                    department: 'Engineer'
                },
                {
                    title: 'love or lie',
                    date: '',
                    department: 'sale'
                },
                {
                    title: 'live is shot',
                    date: '',
                    department: 'manager'
                },
                {
                    title: 'i am bat man',
                    date: '',
                    department: 'maid'
                }
            ]
        };
    }

    render() {
        const { arrayTest, arrayTestList } = this.state;
        return (
            <React.Fragment>
                <GuideLineView arrayTest={arrayTest} arrayTestList={arrayTestList} />
            </React.Fragment>
        );
    }
}
export default compose(
    withRouter,
    translate,
    connect(
        (state, props) => ({
            isLoading: getLoading(state)
        }),
        (
            dispatch,
            {
                history,
                match: {
                    // eslint-disable-next-line no-empty-pattern
                    params: {}
                }
            }
        ) => ({
            getAllDomain() {
                dispatch(getAllDomain());
            },
            changeStatusExpire(id, action) {
                dispatch(changeStatusExpire(id, action));
            }
        })
    ),
    lifecycle({
        componentDidMount() {
            this.props.getAllDomain();
        }
    })
)(guideLine);
