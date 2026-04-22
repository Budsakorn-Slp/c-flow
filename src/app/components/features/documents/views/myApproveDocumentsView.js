import React, { Component, Fragment } from 'react';
import 'react-datepicker/dist/react-datepicker.css';
import { translate } from 'react-switch-lang';
import { Label, Icon, Table } from 'semantic-ui-react';
import FavMenu from '../../share/menu/favMenu';
import AllMenu from '../../share/menu/allMenu';
import Announce from '../../share/announceList';
import ProfileUser from '../../share/components/profile';
import { CORE_API_ENDPOINT } from '../../../../../lib';
class MyApproveDocumentsView extends Component {
    constructor(props) {
        super(props);
        this.state = {
            modalManageMenu: false
        };
    }
    openModalManageMenu = () => {
        this.setState({ modalManageMenu: true });
    };
    closeModalManageMenu = () => {
        this.setState({ modalManageMenu: false });
    };
    submitUpdate = (data) => {
        this.props.submitUpdate(data);
    };
    uploadProfile = (file) => {
        this.props.uploadProfile(file);
    };
    submitUpdateSocial = (body) => {
        this.props.submitUpdateSocial(body);
    };
    getImageTeam = (id) => {
        let imageUrl = `${CORE_API_ENDPOINT}/image/myprofile/${id}`;
        return imageUrl ? imageUrl : '/assets/images/bg-mountain.jpg';
    };
    callImageSocial = (id) => {
        let imageUrl = `${CORE_API_ENDPOINT}/image/social/${id}`;
        return imageUrl;
    };
    redirectSocial = (e) => {
        let url =
            e.social.refUrl.includes('https://') || e.social.refUrl.includes('http://')
                ? e.social.refUrl + '/' + e.textId
                : 'http://' + e.social.refUrl + '/' + e.textId;
        window.open(url, '_blank');
    };
    statusColor = (status) => {
        switch (status) {
            case 'DRAFT':
                return 'bg-gray-400 ';
            case 'IN-PROCESS':
                return 'bg-blue-400 ';
            case 'APPROVE':
                return 'bg-green-600 ';
            case 'DONE':
                return 'bg-green-600 ';
            case 'REJECT':
                return 'bg-red-600 ';
            case 'CANCEL':
                return 'bg-orange-600 ';
            case 'SUBMIT':
                return 'bg-blue-500 ';
            case 'WAITING':
                return 'bg-cyan-500 ';
            default:
                break;
        }
    };
    openModalManageMenu = () => {
        this.props.openModalManageMenu();
    };
    goToDetail = (code, id) => {
        this.props.goToDetail(code, id);
    };
    render() {
        const { modalManageMenu } = this.state;
        const { t, documentList } = this.props;
        let dataList = [...documentList];
        return (
            <Fragment>
                <div className="w-full ">
                    <Table unstackable className="!shadow-md !border-2  !border-solid !border-gray-200">
                        <Table.Header>
                            <Table.Row>
                                <Table.HeaderCell>Code</Table.HeaderCell>
                                <Table.HeaderCell>Document No.</Table.HeaderCell>
                                <Table.HeaderCell>Title</Table.HeaderCell>
                                <Table.HeaderCell textAlign="center">Status</Table.HeaderCell>
                                <Table.HeaderCell textAlign="right">Description</Table.HeaderCell>
                            </Table.Row>
                        </Table.Header>

                        <Table.Body>
                            {dataList && dataList.length > 0 ? (
                                dataList.map((doc, i) => {
                                    return (
                                        <Table.Row
                                            key={i}
                                            onClick={() => this.goToDetail(doc.documentCode, doc.id)}
                                            className="!cursor-pointer hover:!bg-gray-200 transition-all"
                                        >
                                            <Table.Cell className="truncate">{doc.documentCode}</Table.Cell>
                                            <Table.Cell className="truncate">{doc.document.documentNo}</Table.Cell>
                                            <Table.Cell className="truncate">{doc.document.title}</Table.Cell>
                                            <Table.Cell>
                                                <div className={`min-w-fit  w-[10%] text-center font-semibold flex justify-center mx-auto`}>
                                                    <div
                                                        className={`text-white px-2 py-1 rounded-lg min-w-[60px] w-28 ${this.statusColor(
                                                            doc.document.status
                                                        )}`}
                                                    >
                                                        {doc.document.status}
                                                    </div>
                                                </div>
                                            </Table.Cell>
                                            <Table.Cell textAlign="right" className="truncate">
                                                {doc.document.description}
                                            </Table.Cell>
                                        </Table.Row>
                                    );
                                })
                            ) : (
                                <p className="text-center text-gray-400 py-6">No Data</p>
                            )}
                        </Table.Body>
                    </Table>
                </div>
            </Fragment>
        );
    }
}

export default translate(MyApproveDocumentsView);
