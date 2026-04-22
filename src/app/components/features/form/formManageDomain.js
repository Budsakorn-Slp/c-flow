import dayjs from 'dayjs';
import React from 'react';
import { translate } from 'react-switch-lang';
import { Input, Form, Checkbox, Button, Icon } from 'semantic-ui-react';
class domain extends React.Component {
    constructor(props) {
        super(props);
        const data = props.domainById;
        this.state = {
            today: new Date(),
            domainName: !props.isCreate ? data.domainName : '',
            expireDate: !props.isCreate ? (data.expireDate ? dayjs(data.expireDate).format('YYYY-MM-DD') : '') : '',
            isNeverExpire: !props.isCreate ? data.isNeverExpire : false
        };
    }

    onChange = (e, { name, value }) => {
        this.setState({ [name]: value });
    };
    backToList = () => {
        this.props.onClickGoto();
    };
    onChangeCheckBox = () => {
        this.setState({ isNeverExpire: !this.state.isNeverExpire });
    };
    onClickSubmit = () => {
        if (this.props.isView) {
            this.props.onClickGoto(`/domain/update/${this.props.domainById._id}`);
        } else {
            this.props.onClickSubmit(this.state, this.props.isUpdate ? this.props.onClickSubmit.id : null);
        }
    };
    checkValid(name, date, isExpire) {
        if (!name) {
            return true;
        } else if (!isExpire && !date) {
            return true;
        } else {
            return false;
        }
    }
    render() {
        const { domainName, expireDate, isNeverExpire, today } = this.state;
        const { title, isView } = this.props;
        return (
            <React.Fragment>
                <div className="containerDomain ">
                    <div className="domainCard rounded-3xl shadow">
                        <h1 className=" font-bold">{title} Domain</h1>
                        <Form.Field required>
                            <label>Domain</label>
                            <Input placeholder="Domain" name="domainName" value={domainName} onChange={this.onChange} disabled={isView} />
                        </Form.Field>
                        <Form.Field required>
                            <label>Expire</label>
                            <Input
                                placeholder="DD/MM/YYYY"
                                name="expireDate"
                                value={expireDate}
                                type="date"
                                min={dayjs(today).format('YYYY-MM-DD')}
                                onChange={this.onChange}
                                disabled={isNeverExpire || isView}
                                style={{ background: isNeverExpire ? '#dadada' : '' }}
                            />
                        </Form.Field>
                        <Form.Field required>
                            <Checkbox
                                label="Never Expire"
                                name="isNeverExpire"
                                onChange={this.onChangeCheckBox}
                                disabled={expireDate ? true : false || isView}
                                checked={isNeverExpire}
                            />
                        </Form.Field>
                        <div className="buttonExpire">
                            <Button icon labelPosition="left" basic color="orange" onClick={this.backToList} size="small">
                                <Icon name="caret left" />
                                Back
                            </Button>
                            <div className="baseBtn">
                                <Button
                                    icon
                                    labelPosition="left"
                                    onClick={this.onClickSubmit}
                                    disabled={this.checkValid(domainName, isNeverExpire, expireDate)}
                                >
                                    <Icon name={isView ? 'edit' : 'check'} />
                                    {isView ? 'Update' : 'Submit'}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}
domain.defaultProps = {
    domainName: '',
    expireDate: false,
    isNeverExpire: false,
    isCreate: false,
    isView: false,
    isUpdate: false
};
export default translate(domain);
