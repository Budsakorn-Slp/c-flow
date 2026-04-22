/* eslint-disable no-useless-escape */
import React from "react";
import { translate } from "react-switch-lang";
import { Form, Input, Select, Checkbox } from "semantic-ui-react";
import UserManageControllers from "../../../share/userManage/controllers/userManageControllers";
import ButtonFooter from "../../component/buttonFooter";

class ViewFormApprovalDocumentFlow extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      ...this.props.data,
    };
  }

  onChange = (e, { name, value, checked }) => {
    let newValue = value;
    let inputValue = "";

    /** canInsertApproveFlow is checkbox value */
    if (name === "canInsertApproveFlow") {
      newValue = checked;
    } else if (name === "minUserLevelApproveAccept") {
      inputValue = value.match(/[+\-]*(\.\d+|\d+(\.\d+)?)/g) || 0;
      newValue = inputValue;
    }
    this.setState({ [name]: newValue });
  };

  autoCreateBody = (datas) => {
    const newData = datas.map((data) => ({
      ...data,
      userId: data.id,
    }));
    this.setState({ fixApprovalUser: newData });
  };
  // autoCreateBody = (datas) => {
  //     const newData = datas.map(data => ({
  //         ...data,
  //         userId: data.id  // ใส่ userId ที่เท่ากับ id
  //     }));

  //     this.setState(prevState => ({
  //         fixApprovalUser: [...(prevState.fixApprovalUser || []), ...newData]
  //     }));

  // }

  submitData = () => {
    const { code, runningPrefix, minUserLevelApproveAccept,fixApprovalUser,canInsertApproveFlow,description,} = this.state;

    let fixApprovalUserArray =
      Array.isArray(fixApprovalUser) && fixApprovalUser.length > 0 ? fixApprovalUser.map((b, i) => {
            return {
              userId: b.id,
              approvalLevel: i + 1,
              isRequestApprove: b.isRequestApprove ? true : false,
            };
          })
        : [];

    const fixApprovalUserUpdated = fixApprovalUser;

    let body = {
      test: 1123,
      code: code ? code : "",
      runningPrefix: runningPrefix ? runningPrefix : "",
      minUserLevelApproveAccept: minUserLevelApproveAccept? parseInt(minUserLevelApproveAccept, 10): 0,
      description: description ? description : "",
      canInsertApproveFlow: canInsertApproveFlow ? canInsertApproveFlow : false,
      fixApprovalUser: fixApprovalUserUpdated,
    };

    this.props.submitData(body);
  };

  render() {
    const { t, isView, title, backFn, documentCodeMasterData, isUpdate, data } =
      this.props;

    const { runningPrefix, description,code,minUserLevelApproveAccept,canInsertApproveFlow,fixApprovalUser, } = this.state;

    const isInsertApproveFlow =
      data.fixApprovalUser.length >= minUserLevelApproveAccept;

    return (
      <React.Fragment>
        <div className="mainForm">
          <div className="secondForm">
            <div className="text-4xl text-black">{title}</div>
            <hr className="my-4" />
            {/* <br></br> */}

            <Form>
              {/* documentCodeMasterData */}
              <div className="flex justify-between">
                <div className="w-[50%]">
                  <div className="flex justify-between py-3">
                    <div className="w-[98.5%]">
                      <Form.Field
                        required={!isView}
                        control={Select}
                        name="code"
                        onChange={this.onChange}
                        value={code}
                        options={documentCodeMasterData}
                        placeholder={t("settings.documentCodeMasterData")}
                        label={t("settings.documentCodeMasterData")}
                        disabled={isView || isUpdate}
                      ></Form.Field>
                    </div>
                  </div>
                  <div className="flex justify-between py-3">
                    <div className="w-[98.5%]">
                      <Form.Field
                        required={!isView}
                        control={Input}
                        name="runningPrefix"
                        onChange={this.onChange}
                        value={runningPrefix}
                        placeholder={t("settings.runningPrefix")}
                        label={t("settings.runningPrefix")}
                        disabled={isView}
                      ></Form.Field>
                    </div>
                  </div>
                  <div className="flex justify-between py-3">
                    <div className="w-[98.5%]">
                      <Form.Field
                        required={!isView}
                        control={Input}
                        name="minUserLevelApproveAccept"
                        onChange={this.onChange}
                        value={minUserLevelApproveAccept}
                        placeholder={t("settings.minUserLevelApproveAccept")}
                        label={t("settings.minUserLevelApproveAccept")}
                        disabled={isView}
                      ></Form.Field>
                    </div>
                  </div>
                  <div className="flex justify-between py-3">
                    <div className="w-[98.5%]">
                      <Form.Field
                        // required={!isView}
                        control={Input}
                        name="description"
                        onChange={this.onChange}
                        value={description}
                        placeholder={t("settings.description")}
                        label={t("settings.description")}
                        disabled={isView}
                      ></Form.Field>
                    </div>
                  </div>

                  <div className="flex justify-between py-3">
                    <div className="w-[98.5%]">
                      <Form.Field
                        // required={!isView}
                        control={Checkbox}
                        name="canInsertApproveFlow"
                        onChange={this.onChange}
                        value={canInsertApproveFlow}
                        placeholder={t("settings.canInsertApproveFlow")}
                        label={t("settings.canInsertApproveFlow")}
                        disabled={isView}
                        defaultChecked={canInsertApproveFlow}
                      ></Form.Field>
                    </div>
                  </div>

                  {/* canInsertApproveFlow */}
                </div>
                <div className="w-[50%]">
                  {/* <div className="flex justify-between"> */}
                  {/* <div className="w-[50%]"> */}
                  <p className="titleField bold">
                    {t("settings.approvalList")}
                  </p>
                  <UserManageControllers
                    autoCreateBody={this.autoCreateBody}
                    data={fixApprovalUser}
                    isView={isView}
                  />
                  {/* </div> */}
                  {/* <div className="w-[49.5%]">

                                        </div> */}
                  {/* </div> */}
                </div>
              </div>

              <br></br>
            </Form>
            <br></br>
            {/* <div className="flex justify-center">
                            {
                                !isView && (
                                    <TrueActionButton
                                        submitData={this.submitData}
                                        valueCheckButton={!runningPrefix || !(runningPrefix.trim() !== '') || !code || !minUserLevelApproveAccept}
                                    />
                                )
                            }

                            <FalseActionButton backFn={backFn} />


                        </div> */}
            <ButtonFooter
              isView={isView}
              submitData={this.submitData}
              conditionCheck={
                !runningPrefix ||
                !(runningPrefix.trim() !== "") ||
                !code ||
                !minUserLevelApproveAccept
              }
              backFn={backFn}
            />
          </div>
        </div>
      </React.Fragment>
    );
  }
}

ViewFormApprovalDocumentFlow.defaultProps = {
  isView: false,
  isUpdate: false,
  isCreate: false,
};
export default translate(ViewFormApprovalDocumentFlow);
