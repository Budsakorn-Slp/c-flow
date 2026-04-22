/* eslint-disable radix */
import React from 'react';
import { t, translate } from 'react-switch-lang';
import { Form, Input } from 'semantic-ui-react';
// import { toast } from 'react-toastify';
import Button from '@material-ui/core/Button';
import Icon from '@mdi/react';
import { mdiCheck,mdiArrowLeft } from '@mdi/js';

class CreateTeamView extends React.Component {
    constructor(props) {
        super(props);
        const { data } = this.props;

        this.state = {
            nameTh: data ? data.nameTh : '',
            nameEn: data ? data.nameEn : '',
            descriptionTh: data ? data.descriptionTh : '',
            descriptionEn: data ? data.descriptionEn : '',
            costCenterId: data ? data.costCenterId : '',
            location: data ? data.location : '',
            email: data ? data.email : '',
            teamLimit: data ? data.teamLimit : null,
            teamAdmins: data ? data.teamAdmins.map((s) => s.empId) : null,
            teamAdminCanApproveAnnouncement: data ? data.teamAdminCanApproveAnnouncement : true,
            approveAnnouncementUserId: data ? data.approveAnnouncementUserId : null,
            open: false,
            base64Logo: {},
            base64Banner: {}
        };
    }
    onClickSubmit = () => {
        this.props.onClickSubmit(this.state);
    };
    onClickBack = () => {
        this.props.backToPageTeam();
    };

    onChangeLimit = (e, i) => {
        const { teamLimit } = this.state;
        let receiveValue = teamLimit;
        receiveValue[i].limit = parseInt(e.target.value);

        this.setState({ teamLimit: receiveValue });
    };
    addRow = () => {
        const { teamLimit } = this.state;
        let emptyObj = {
            jobId: '',
            limit: 0
        };
        let setArray = teamLimit;
        setArray.push(emptyObj);
        this.setState({ teamLimit: setArray });
    };
    deleteRow = (i) => {
        const { teamLimit } = this.state;
        let setArray = teamLimit;
        setArray.splice(i, 1);
        this.setState({ teamLimit: setArray });
    };
    onChange = (e, { name, value, checked }) => {
        if (name !== 'teamAdminCanApproveAnnouncement') {
            this.setState({ [name]: value });
        } else {
            this.setState({ [name]: checked });
        }
    };
    onChangeTeamAdmins = (e, { name, value, checked }) => {
        this.setState({ teamAdmins: value });
    };

    onChangeJobId = (value, i) => {
        const { teamLimit } = this.state;

        let receiveValue = teamLimit;
        receiveValue[i].jobId = value.value;

        this.setState({ teamLimit: receiveValue });
    };
    modalAction = () => {
        this.setState({ open: !this.state.open });
    };
    modalClose = () => {
        this.setState({ open: !this.state.open });
    };
    getFilesLogo(typeFile, files) {
        console.log(files);
        try {
            this.setState({ base64Logo: files.base64 });
        } catch (error) {
            console.log(error);
        }
    }
    getFilesBanner(typeFile, files) {
        try {
            this.setState({ base64Banner: files.base64 });
        } catch (error) {
            console.log(error);
        }
    }

    validate = () => {
        const { imageIcon } = this.state;
        return Object.keys(imageIcon).length === 0 ? true : false;
    };
    onClickSubmitLogo = () => {
        this.props.onClickSubmitLogo(this.state.base64Logo);
    };
    onClickSubmitBanner = () => {
        this.props.onClickSubmitBanner(this.state.base64Banner);
    };

    render() {
        const {  title } = this.props;

        const {
            nameTh,
            nameEn,
            descriptionTh,
            descriptionEn,
            costCenterId,
            location,
            email,
            teamLimit,
            teamAdminCanApproveAnnouncement
        } = this.state;
        console.log('teamLimit', teamLimit);
        return (
            <React.Fragment>
                <div className="mainForm">
                    <div className="secondForm">
                        <div className="text-4xl text-black">{title}</div>
                        <hr className="my-4" />
                        <br></br>
                        <Form>
                            <div className="flex justify-between">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        required
                                        control={Input}
                                        name="nameTh"
                                        onChange={this.onChange}
                                        value={nameTh}
                                        placeholder={t('teams.nameTh')}
                                        label={t('teams.nameTh')}
                                        disabled={title === 'view'}
                                    ></Form.Field>
                                </div>
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        required
                                        control={Input}
                                        name="nameEn"
                                        onChange={this.onChange}
                                        value={nameEn}
                                        placeholder={t('teams.nameEn')}
                                        label={t('teams.nameEn')}
                                        disabled={title === 'view'}
                                    ></Form.Field>
                                </div>
                            </div>
                            <br></br>
                            <div className="flex justify-between">
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        control={Input}
                                        name="descriptionTh"
                                        onChange={this.onChange}
                                        value={descriptionTh}
                                        placeholder={t('teams.descriptionTh')}
                                        label={t('teams.descriptionTh')}
                                        disabled={title === 'view'}
                                    ></Form.Field>
                                </div>
                                <div className="w-[49.5%]">
                                    <Form.Field
                                        control={Input}
                                        name="descriptionEn"
                                        onChange={this.onChange}
                                        value={descriptionEn}
                                        placeholder={t('teams.descriptionEn')}
                                        label={t('teams.descriptionEn')}
                                        disabled={title === 'view'}
                                    ></Form.Field>
                                </div>
                            </div>
                            <br></br>
                            <div className="flex justify-between">
                                <div className="w-[50%]">
                                    <Form.Field
                                        required
                                        control={Input}
                                        name="costCenterId"
                                        onChange={this.onChange}
                                        value={costCenterId}
                                        placeholder={t('teams.costCenterId')}
                                        label={t('teams.costCenterId')}
                                        disabled={title === 'view'}
                                    ></Form.Field>
                                </div>
                                <div className="w-[32.66666666666667%] mx-[1%]">
                                    <Form.Field
                                        control={Input}
                                        name="location"
                                        onChange={this.onChange}
                                        value={location}
                                        placeholder={t('teams.location')}
                                        label={t('teams.location')}
                                        disabled={title === 'view'}
                                    ></Form.Field>
                                </div>
                                <div className="w-[32.66666666666667%]">
                                    <Form.Field
                                        control={Input}
                                        name="email"
                                        onChange={this.onChange}
                                        value={email}
                                        placeholder={t('teams.email')}
                                        label={t('teams.email')}
                                        disabled={title === 'view'}
                                    ></Form.Field>
                                </div>
                            </div>
                            {/* <div>
                                <Table>
                                    <Table.Header>
                                        <Table.Row>
                                            <Table.HeaderCell className="w-[5%]">{t('teams.no')}</Table.HeaderCell>
                                            <Table.HeaderCell className="w-[37.5%]"> {t('teams.job')}</Table.HeaderCell>
                                            <Table.HeaderCell className="w-[10%]"></Table.HeaderCell>
                                            <Table.HeaderCell className="w-[37.5%]"> {t('teams.limit')}</Table.HeaderCell>
                                            <Table.HeaderCell className="w-[10%]"></Table.HeaderCell>
                                        </Table.Row>
                                    </Table.Header>
                                    {Array.isArray(teamLimit) &&
                                        teamLimit.length > 0 &&
                                        teamLimit.map((value, i) => {
                                            return (
                                                <React.Fragment>
                                                    <Table.Body>
                                                        <Table.Row>
                                                            <Table.Cell className="w-[5%]">{i + 1}</Table.Cell>
                                                            <Table.Cell className="w-[37.5%]">
                                                                <Form.Field
                                                                    control={Select}
                                                                    name="jobId"
                                                                    placeholder="โปรดใส่รายละเอียด"
                                                                    value={value.jobId}
                                                                    disabled
                                                                    options={teamLimitOption}
                                                                />
                                                            </Table.Cell>
                                                            <Table.Cell className="w-[10%]">
                                                                <Icon
                                                                    color="blue"
                                                                    name="plus square"
                                                                    size="big"
                                                                    onClick={this.modalAction}
                                                                    disabled={title === 'view'}
                                                                ></Icon>

                                                                <Modal open={open} size="mini" dimmer="blurring" key={i}>
                                                                    <Header>
                                                                        <div className="flex justify-between">
                                                                            <div>{t('it.preview')}</div>
                                                                            <div>
                                                                                <Icon color="black" name="x" onClick={this.modalClose}></Icon>
                                                                            </div>
                                                                        </div>
                                                                    </Header>
                                                                    <Modal.Content>
                                                                        <div className="!flex !justify-center !items-center">
                                                                            <Form.Field
                                                                                control={Select}
                                                                                name="jobId"
                                                                                placeholder="โปรดใส่รายละเอียด"
                                                                                value={value.jobId}
                                                                                onChange={(name, value) => this.onChangeJobId(value, i)}
                                                                                disabled={title === 'view'}
                                                                                options={teamLimitOption}
                                                                            />
                                                                        </div>
                                                                    </Modal.Content>
                                                                    <Modal.Actions>
                                                                        <Button color="blue" size="small" onClick={this.modalAction}>
                                                                            {t('all.add')}
                                                                        </Button>
                                                                    </Modal.Actions>
                                                                </Modal>
                                                            </Table.Cell>
                                                            <Table.Cell className="w-[37.5%]">
                                                                <Form.Field
                                                                    control={Input}
                                                                    type="number"
                                                                    name="limit"
                                                                    placeholder="โปรดใส่จำนวน"
                                                                    value={value.limit}
                                                                    onChange={(e) => this.onChangeLimit(e, i)}
                                                                    disabled={title === 'view'}
                                                                />
                                                            </Table.Cell>
                                                            <Table.Cell className="w-[10%]">
                                                                <Icon
                                                                    color="red"
                                                                    name="trash alternate"
                                                                    size="big"
                                                                    onClick={() => this.deleteRow(i)}
                                                                    disabled={title === 'view'}
                                                                ></Icon>
                                                            </Table.Cell>
                                                        </Table.Row>
                                                    </Table.Body>
                                                </React.Fragment>
                                            );
                                        })}
                                </Table>
                            </div> */}
                            {/* <div className="flex justify-end">
                                <Icon name="plus circle" color="black" onClick={this.addRow} disabled={title === 'view'}></Icon>

                                {t('all.add')}
                            </div> */}
                            {/* <div>
                                <Form.Field
                                    required
                                    width={10}
                                    control={Select}
                                    label={t('teams.teamAdmins')}
                                    name="teamAdmins"
                                    value={teamAdmins}
                                    options={adminsOption}
                                    onChange={this.onChangeTeamAdmins}
                                    fluid
                                    multiple
                                    search
                                    selection
                                    clearable
                                    disabled={title === 'view'}
                                />
                            </div> */}
                            {/* <br></br> */}
                            {/* <div>
                                <Form.Field
                                    required
                                    control={Input}
                                    name="approveAnnouncementUserId"
                                    onChange={this.onChange}
                                    value={approveAnnouncementUserId}
                                    placeholder={t('teams.approveAnnouncementUserId')}
                                    label={t('teams.approveAnnouncementUserId')}
                                    disabled={title === 'view'}
                                ></Form.Field>
                            </div> */}
                            <br></br>

                            <div className="flex items-center">
                                <Form.Checkbox
                                    label={`${t('teams.teamAdminCanApproveAnnouncement')}`}
                                    disabled={title === 'View'}
                                    name="teamAdminCanApproveAnnouncement"
                                    value={teamAdminCanApproveAnnouncement}
                                    checked={teamAdminCanApproveAnnouncement}
                                    onChange={this.onChange}
                                />
                            </div>

                            {/* <Grid columns="equal">
                                <Grid.Column width={5}>
                                    <div className="bg-white border border-gray-200 rounded-lg shadow relative   !min-h-[290px]">
                                        <div className="!flex !justify-center !min-w-[292px] !min-h-[122.5px] !max-w-[292px] !max-h-[122.5px]">
                                            <Image size="small" className="rounded-t-lg" src={base64Logo} alt="" />
                                        </div>
                                        <div className="p-5">
                                            <h3 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 ">Logo</h3>
                                            <div className="">
                                                <p>{name}</p>

                                                <FileBase64 multiple={false} onDone={this.getFilesLogo.bind(this, name)} />
                                            </div>
                                            <div className="!flex !justify-end !pt-4">
                                                
                                                <Button
                                                    color="blue"
                                                    size="small"
                                                    onClick={this.onClickSubmitLogo}
                                                    className="!text-xl"
                                                    disabled={title === 'view' || !base64Logo}
                                                >
                                                    Update Logo
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </Grid.Column>
                                <Grid.Column>
                                    <div className="bg-white border border-gray-200 rounded-lg shadow relative !min-h-[290px] ">
                                        <div className="!flex !justify-center !min-w-[292px] !min-h-[122.5px] !max-w-[292px] !max-h-[122.5px]">
                                            <Image size="small" className="rounded-t-lg" src={base64Banner} alt="" />
                                        </div>
                                        <div className="p-5">
                                            <h3 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 ">Banner</h3>
                                            <div className="w-[50%]">
                                                <p>{name}</p>

                                                <FileBase64 multiple={false} onDone={this.getFilesBanner.bind(this, name)} />
                                            </div>
                                            <div className="!flex !justify-end !pt-4">
                                                
                                                <Button
                                                    color="blue"
                                                    size="small"
                                                    className="!text-xl"
                                                    onClick={this.onClickSubmitBanner}
                                                    disabled={title === 'view'}
                                                >
                                                    Update Banner
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </Grid.Column>
                            </Grid> */}
                        </Form>
                        <br></br>
                        <div className="flex justify-center">
                            <Button onClick={this.onClickSubmit} className="btnBlue baseBtn" disabled={!nameTh || !nameEn || !costCenterId}>
                                <div className="wrapperIconBtn">
                                    <Icon path={mdiCheck} size={1.2} />
                                </div>
                                <div className="wrapperContentBtn textBtn">{t('common.save')}</div>
                                
                            </Button>
                            <Button className="btnGray baseBtn" onClick={this.onClickBack}>
                                <div className="wrapperIconBtn">
                                    <Icon path={mdiArrowLeft} size={1.2} />
                                </div>
                                <div className="wrapperContentBtn textBtn">{t('common.back')}</div>
                            </Button>
                        </div>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}
export default translate(CreateTeamView);
