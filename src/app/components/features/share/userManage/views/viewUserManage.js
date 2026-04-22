import React from "react";
import { translate, getLanguage } from "react-switch-lang";
import UserListModal from "../../modal/userListModal";
import { Button, Grid, Checkbox } from "semantic-ui-react";
import TrueActionButton from "../../button/trueActionButton";

class ViewUserManage extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            ...this.setDefaultData(),
            isOpenModalSelectUser: false,
            usersData: Array.isArray(this.props.usersData) && this.props.usersData.length > 0
                ? this.props.usersData : []
        }
    }

    setDefaultData = () => {
        const { data, isOkrSettings, usersData } = this.props
        console.log("setDefaultData", usersData)
        console.log("setDefaultData", data)
        let array = []
        array = Array.isArray(data) && data.length > 0 ? data.map((b, i) => {
            if (isOkrSettings) {
                let user = Array.isArray(usersData) && usersData.length > 0 ? usersData.find(bz => bz.id === b.userId) : ""
                console.log("user", user)
                return ({
                    "canCreateOkr": b.canCreateOkr,
                    "canEditOkr": b.canEditOkr,
                    "canDeleteOkr": b.canDeleteOkr,
                    "canChangeProgressOkr": b.canChangeProgressOkr,
                    ...user
                })
            } else {
                return ({
                    "approvalLevel": b.approvalLevel,
                    "isRequestApprove": b.isRequestApprove,
                    ...b.user
                })
            }

        }) : []
        console.log("body", array)
        return ({
            usersSelectArray: array
        })
    }

    onChange = (e, { name, value, checked, id, ids }) => {
        console.log("onchange", name)
        console.log("onchange", e.target)
        console.log("onchange", id)
        console.log("onchange", checked)
        let { usersData, usersSelectArray } = this.state
        let newDataArray = Array.isArray(usersSelectArray) && usersSelectArray.length > 0 ? usersSelectArray : []
        let findIndex = Array.isArray(newDataArray) && newDataArray.length > 0 ? newDataArray.findIndex(b => b.id === id) : null

        if (name === "selectUser") {
            // console.log("users", users)
            // console.log("id", id)
            // console.log("filter", filter)
            // if (Array.isArray(usersData) && usersData.length > 0) {
            //     let index = usersData.findIndex(b => b.id === id)
            //     usersData[index]["isSelect"] = checked
            //     this.setState({ usersData: usersData })
            // }

            let findData = Array.isArray(usersSelectArray) && usersSelectArray.length > 0
                ? usersSelectArray.find(b => b.id === id) : null
            if (findData) {
                newDataArray = usersSelectArray.filter(b => b.id !== id)
            } else {
                let dataSelect = Array.isArray(usersData) && usersData.length > 0 ? usersData.find(b => b.id === id) : null
                if (dataSelect) {
                    newDataArray.push(dataSelect)
                    // console.log("newDataArray", newDataArray)
                }
            }
        }
        else if (name === "isRequestApprove") {
            if (findIndex >= 0) {
                newDataArray[findIndex].isRequestApprove = checked
            }
        } else if (name === "createOkr") {
            if (findIndex >= 0) {
                newDataArray[findIndex]["canCreateOkr"] = checked
            }
        } else if (name === "editOkr") {
            if (findIndex >= 0) {
                newDataArray[findIndex]["canEditOkr"] = checked
            }
        } else if (name === "deleteOkr") {
            if (findIndex >= 0) {
                newDataArray[findIndex]["canDeleteOkr"] = checked
            }
        } else if (name === "changeProgressOkr") {
            if (findIndex >= 0) {
                newDataArray[findIndex]["canChangeProgressOkr"] = checked
            }
        }
        this.setState({ usersSelectArray: newDataArray })
        console.log("newDataArray", newDataArray)
        this.props.autoCreateBody(newDataArray)
    }

    onChangePermission = (mode, b) => {
        console.log("onchange", mode)
        console.log("onchange", b)
        let { usersSelectArray } = this.state
        let newDataArray = Array.isArray(usersSelectArray) && usersSelectArray.length > 0 ? usersSelectArray : []
        let findIndex = Array.isArray(newDataArray) && newDataArray.length > 0 ? newDataArray.findIndex(bz => bz.id === b.id) : null

        if (mode === "createOkr") {
            newDataArray[findIndex]["canCreateOkr"] = !newDataArray[findIndex]["canCreateOkr"]
        } else if (mode === "editOkr") {
            newDataArray[findIndex]["canEditOkr"] = !newDataArray[findIndex]["canEditOkr"]
        } else if (mode === "deleteOkr") {
            newDataArray[findIndex]["canDeleteOkr"] = !newDataArray[findIndex]["canDeleteOkr"]
        } else if (mode === "changeProgressOkr") {
            newDataArray[findIndex]["canChangeProgressOkr"] = !newDataArray[findIndex]["canChangeProgressOkr"]
        }
        this.setState({ usersSelectArray: newDataArray })
        console.log("newDataArray", newDataArray)
        this.props.autoCreateBody(newDataArray)

    }

    // onChangeCheckBox = (e, { name, value, checked }) => {
    //     this.setState({ name: checked })
    // }

    changeUserInList = (mode, index) => {
        const { usersSelectArray } = this.state
        let newDatas = [...usersSelectArray]
        // console.log("changeUserInList", usersSelectArray)
        switch (mode) {
            case "up":
                newDatas[index - 1] = usersSelectArray[index]
                newDatas[index] = usersSelectArray[index - 1]
                break;
            case "down":
                newDatas[index] = usersSelectArray[index + 1]
                newDatas[index + 1] = usersSelectArray[index]
                break;
            case "delete":
                newDatas = usersSelectArray.filter((b, i) => i !== index)
                break;
            default:
                break;
        }
        this.setState({ usersSelectArray: newDatas })
        this.props.autoCreateBody(newDatas)

    }





    render() {
        const { t, isView, isOkrSettings } = this.props
        const { isOpenModalSelectUser, usersData,
            usersSelectArray } = this.state
        // const usersDatasIsSelect = Array.isArray(usersData) && usersData.length > 0 ? usersData.filter(b => b.isSelect) : []
        const usersDataLength = Array.isArray(usersSelectArray) && usersSelectArray.length > 0 ? usersSelectArray.length : 0
        const langEn = getLanguage() === "en"
        console.log("this.props", this.props)
        console.log("this.state", this.state)
        return (
            <React.Fragment>
                <UserListModal
                    headerText={t('common.selectUser')}
                    open={isOpenModalSelectUser}
                    canSelectUsers={true}
                    customerData={usersData}
                    onChange={this.onChange}
                    usersSelectArray={usersSelectArray}
                    // actions={<React.Fragment>
                    //     <Button className={"btnAddText rd"}
                    //         onClick={() => this.setState({ isOpenModalSelectUser: false })} >{t('common.close')}</Button>
                    // </React.Fragment>}
                    closeFunction={() => this.setState({ isOpenModalSelectUser: false })}

                />

                {/* <p>Manage User</p> */}
                <Grid>
                    <Grid.Row columns={2}>
                        <Grid.Column verticalAlign={'middle'}>
                            <p className="totalUserField">{t('common.total') + " " + usersDataLength + " " + t('common.users')}</p>
                        </Grid.Column>
                        {
                            !isView &&
                            <Grid.Column verticalAlign={'middle'} textAlign={'right'}>
                                <TrueActionButton
                                    submitData={() => this.setState({ isOpenModalSelectUser: true })}
                                    text={t('common.add')}
                                    right={true}
                                />
                            </Grid.Column>
                        }
                    </Grid.Row>
                    <Grid.Row columns={1}>
                        <Grid.Column>
                            <div className="userManageForm">
                                <Grid>
                                    {
                                        Array.isArray(usersSelectArray) && usersSelectArray.length > 0 ?
                                            <React.Fragment>
                                                <Grid.Row className={"headerSection"}>
                                                    <Grid.Column width={4} verticalAlign={'middle'}>
                                                        <p className="header">{t('common.firstName')} </p>
                                                    </Grid.Column>
                                                    <Grid.Column width={4} verticalAlign={'middle'}>
                                                        <p className="header">{t('common.lastName')} </p>
                                                    </Grid.Column>
                                                    {/* <Grid.Column width={2} verticalAlign={'middle'} textAlign="center">
                                                        <p className="header">{t('common.empId')} </p>
                                                    </Grid.Column> */}
                                                    {
                                                        isOkrSettings ?
                                                            <Grid.Column width={6} verticalAlign={'middle'} textAlign="center">
                                                                <p className="header">{t('common.permissionOkr')} </p>
                                                            </Grid.Column>
                                                            :
                                                            <React.Fragment>
                                                                <Grid.Column width={isView ? 2 : 1} verticalAlign={'middle'} textAlign="center">
                                                                    <p className="header">{t('common.position')} </p>
                                                                </Grid.Column>
                                                                {
                                                                    !isView &&
                                                                    <Grid.Column width={3} verticalAlign={'middle'} textAlign="center">
                                                                        <p className="header">{t('common.controlPosition')} </p>
                                                                    </Grid.Column>
                                                                }
                                                                <Grid.Column width={2} verticalAlign={'middle'} textAlign="center">
                                                                    <p className="header">{t('common.requestApprove')} </p>
                                                                </Grid.Column>
                                                            </React.Fragment>
                                                    }

                                                    {
                                                        !isView &&
                                                        <Grid.Column width={1} verticalAlign={'middle'} textAlign="center">
                                                            <p className="header">{t('common.delete')} </p>
                                                        </Grid.Column>
                                                    }
                                                </Grid.Row>
                                                <Grid.Row>
                                                    <Grid.Column>
                                                        <Grid className={"bodySection"}>
                                                            {
                                                                usersSelectArray.map((b, i) => {
                                                                    console.log("userSelectArray", b)
                                                                    return (
                                                                        <Grid.Row>
                                                                            <Grid.Column width={4}>
                                                                                <p className="text">{b && b.firstNameEN && b.firstNameTH ? langEn ? b.firstNameEN : b.firstNameTH : "-"}</p>
                                                                            </Grid.Column>
                                                                            <Grid.Column width={4}>
                                                                                <p className="text">{b && b.lastNameEN && b.lastNameTH ? langEn ? b.lastNameEN : b.lastNameTH : "-"}</p>
                                                                            </Grid.Column>
                                                                            {/* <Grid.Column width={2} textAlign="center">
                                                                    <p className="text">{b && b.empId ? b.empId : "-"}</p>
                                                                </Grid.Column> */}
                                                                            {
                                                                                isOkrSettings ?
                                                                                    <Grid.Column width={6}>
                                                                                        <Grid>
                                                                                            <Grid.Row columns={1}>
                                                                                                <Grid.Column>

                                                                                                    <Checkbox

                                                                                                        label={t('common.canCreateOkr')}
                                                                                                        name={"createOkr"}
                                                                                                        onChange={() => this.onChangePermission("createOkr", b)}
                                                                                                        disabled={isView}
                                                                                                        checked={b.canCreateOkr ? true : false}
                                                                                                    />

                                                                                                </Grid.Column>
                                                                                                <Grid.Column>

                                                                                                    <Checkbox

                                                                                                        label={t('common.canEditOkr')}
                                                                                                        name={"editOkr"}
                                                                                                        onChange={() => this.onChangePermission("editOkr", b)}
                                                                                                        disabled={isView}
                                                                                                        checked={b.canEditOkr ? true : false}
                                                                                                    />

                                                                                                </Grid.Column>
                                                                                                <Grid.Column>

                                                                                                    <Checkbox

                                                                                                        label={t('common.canDeleteOkr')}
                                                                                                        name={"deleteOkr"}
                                                                                                        onChange={() => this.onChangePermission("deleteOkr", b)}
                                                                                                        disabled={isView}
                                                                                                        checked={b.canDeleteOkr ? true : false}
                                                                                                    />

                                                                                                </Grid.Column>
                                                                                                <Grid.Column>

                                                                                                    <Checkbox

                                                                                                        label={t('common.canChangeProgressOkr')}
                                                                                                        name={"changeProgressOkr"}
                                                                                                        onChange={() => this.onChangePermission("changeProgressOkr", b)}
                                                                                                        disabled={isView}
                                                                                                        checked={b.canChangeProgressOkr ? true : false}
                                                                                                    />

                                                                                                </Grid.Column>
                                                                                            </Grid.Row>
                                                                                        </Grid>
                                                                                    </Grid.Column>
                                                                                    :
                                                                                    <React.Fragment>
                                                                                        <Grid.Column width={isView ? 2 : 1} textAlign="center">
                                                                                            <p className="text"> {i + 1}</p>
                                                                                        </Grid.Column>
                                                                                        {
                                                                                            !isView &&
                                                                                            <Grid.Column width={3} textAlign="center">
                                                                                                {
                                                                                                    i !== 0 &&
                                                                                                    <Button className="btnAdd" icon={'arrow up'} onClick={() => this.changeUserInList("up", i)} />
                                                                                                }
                                                                                                {
                                                                                                    i + 1 !== usersDataLength &&
                                                                                                    <Button className="btnAdd" icon={'arrow down'} onClick={() => this.changeUserInList("down", i)} />
                                                                                                }
                                                                                            </Grid.Column>
                                                                                        }
                                                                                        <Grid.Column width={2} verticalAlign={'middle'} textAlign="center">
                                                                                            <Checkbox
                                                                                                id={b.id}
                                                                                                name={"isRequestApprove"}
                                                                                                checked={b.isRequestApprove ? true : false}
                                                                                                onChange={this.onChange}
                                                                                                disabled={isView}
                                                                                            />
                                                                                        </Grid.Column>
                                                                                    </React.Fragment>
                                                                            }
                                                                            {
                                                                                !isView &&

                                                                                <Grid.Column width={1} textAlign="center">
                                                                                    <Button className="btnDelete" icon={'trash bin'} onClick={() => this.changeUserInList("delete", i)} />
                                                                                </Grid.Column>
                                                                            }
                                                                        </Grid.Row>
                                                                    )
                                                                })
                                                            }
                                                        </Grid>
                                                    </Grid.Column>
                                                </Grid.Row>

                                            </React.Fragment>

                                            :
                                            <Grid.Row>
                                                <Grid.Column textAlign={'center'}>
                                                    <p>{isOkrSettings ? t('common.noAdmin') : t('common.noApproval')}</p>
                                                </Grid.Column>
                                            </Grid.Row>
                                    }
                                </Grid>
                            </div>
                        </Grid.Column>
                    </Grid.Row>
                </Grid>
            </React.Fragment>
        )
    }
}
ViewUserManage.defaultProps = {
    isView: false,
    isOkrSettings: false
}
export default translate(ViewUserManage)