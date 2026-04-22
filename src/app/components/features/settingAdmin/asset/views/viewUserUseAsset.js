/* eslint-disable no-useless-escape */
import React from "react";
import { translate } from "react-switch-lang";
import FalseActionButton from "../../../share/button/falseActionButton";
import { teamId } from "../../../../../constant";


class ViewUserUseAsset extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            ...this.props.data
        }
    }

    onChange = (e, { name, value, checked }) => {
        let newValue = value
        let inputValue = 0
        // if (name === "isRent") {
        //     newValue = checked
        // }
        switch (name) {
            case "isRent":
                newValue = checked
                break;
            case "pricePerItem":
                inputValue = value.match(/[+\-]*(\.\d+|\d+(\.\d+)?)/g) || "";
                newValue = inputValue
                break;
            case "price":
                inputValue = value.match(/[+\-]*(\.\d+|\d+(\.\d+)?)/g) || "";
                newValue = inputValue
                break;
            case "itemQty":
                inputValue = value.match(/[+\-]*(\.\d+|\d+(\.\d+)?)/g) || "";
                newValue = inputValue
                break;
            case "documentTotalPrice":
                inputValue = value.match(/[+\-]*(\.\d+|\d+(\.\d+)?)/g) || "";
                newValue = inputValue
                break;
            default:
                break;
        }
        this.setState({ [name]: newValue })
    }

    submitData = () => {
        const { isUpdate } = this.props
        const { nameEn, nameTh, code, descriptionTh, descriptionEn, assetTypeId
            , price, itemQty, unit, refDocumentNo, documentTotalPrice
            , serialNumber, documentOrderDate, isRent, pricePerItem, isNewAsset } = this.state

        let submitData = {}
        let bodyInfo = {
            nameEn: nameEn ? nameEn : "",
            nameTh: nameTh ? nameTh : "",
            code: code ? code : "",
            descriptionTh: descriptionTh ? descriptionTh : "",
            descriptionEn: descriptionEn ? descriptionEn : "",
            assetTypeId: assetTypeId ? assetTypeId : "",
            ownerTeamId: teamId,
        }

        let bodyPrice = {
            price: Array.isArray(price) && price.length > 0 ? price[0] : 0,
            itemQty: Array.isArray(itemQty) && itemQty.length > 0 ? itemQty[0] : 0,
            pricePerItem: Array.isArray(pricePerItem) && pricePerItem.length > 0 ? pricePerItem[0] : 0,
            unit: unit ? unit : "",
            refDocumentNo: refDocumentNo ? refDocumentNo : "",
            documentTotalPrice: Array.isArray(documentTotalPrice) && documentTotalPrice.length > 0 ? documentTotalPrice[0] : 0,
            serialNumber: serialNumber ? serialNumber : "",
            documentOrderDate: documentOrderDate ? documentOrderDate : "",
            isRent: isRent ? isRent : false,
        }

        if (isNewAsset) {
            submitData = { ...bodyInfo, ...bodyPrice }
        } else if (isUpdate) {
            submitData = { ...bodyInfo }
        } else {
            submitData = { ...bodyPrice }
        }

        this.props.submitData(submitData)
    }

    searchItem = () => {
        const { searchItemDatas } = this.state
        if (Array.isArray(searchItemDatas) && searchItemDatas.length > 0) {
            this.onSearchData(searchItemDatas)
        } else {
            this.setState({ isLoadAndSearchFirstTimes: true })
            this.props.getData(this.getDataSuccess)

        }
    }

    clearSearchItem = () => {
        let body = {
            nameEn: "",
            nameTh: "",
            code: "",
            descriptionTh: "",
            descriptionEn: "",
            assetTypeId: "",
            unit: "",
        }
        this.setState({ dataFind: {}, isItemAlready: false, ...body })
    }

    _handleKeyDown = (e) => {
        const { code } = this.state
        if (e.key === 'Enter' && code) {
            this.searchItem()
        }
    }

    getDataSuccess = (res) => {
        console.log("getDataSuccess", res)
        if (res && res.result) {
            const datas = Array.isArray(res.datas) && res.datas.length > 0 ? res.datas : []
            this.setState({ isLoadAndSearchFirstTimes: false, searchItemDatas: datas })
            this.onSearchData(datas)
        }
    }

    onSearchData = (datas) => {
        const { code } = this.state
        const dataFind = Array.isArray(datas) && datas.length > 0 ? datas.find(b => b.code === code) : null
        console.log("onSearchData", dataFind)
        let body = {}
        let isItemAlready = false
        let isNewAsset = false
        if (dataFind) {
            isItemAlready = true
            body = {
                nameEn: dataFind.nameEn ? dataFind.nameEn : "",
                nameTh: dataFind.nameTh ? dataFind.nameTh : "",
                code: dataFind.code ? dataFind.code : "",
                descriptionTh: dataFind.descriptionTh ? dataFind.descriptionTh : "",
                descriptionEn: dataFind.descriptionEn ? dataFind.descriptionEn : "",
                assetTypeId: dataFind.assetTypeId ? dataFind.assetTypeId : "",
                unit: dataFind.unit ? dataFind.unit : "",
            }
        } else {
            isNewAsset = true
        }
        this.setState({ ...body, dataFind: dataFind, isItemAlready: isItemAlready, isNewAsset: isNewAsset })
    }

    render() {
        const { title, backFn } = this.props
        //usedBy
        return (
            <React.Fragment>

                <div className="mainForm">
                    <div className="secondForm">
                        <div className="text-black text-4xl">{title}</div>
                        <hr className="my-4" />


                        <br></br>
                        <div className="flex justify-center">

                            <FalseActionButton
                                backFn={backFn}
                            />

                            {/* <Button className="btnGray baseBtn" onClick={backFn}>
                                <div className="wrapperIconBtn">
                                    <Icon path={mdiArrowLeft} size={1.2} />
                                </div>
                                <div className="wrapperContentBtn textBtn">{t('common.back')}</div>
                                <div className="wrapperContentBtn lastIconBtn">
                                    <Icon path={mdiChevronRight} size={1.5} />
                                </div>
                            </Button> */}
                        </div>
                    </div >
                </div >
            </React.Fragment >
        )
    }

}

ViewUserUseAsset.defaultProps = {
    isView: false,
    isUpdate: false,
    isCreate: false
}
export default translate(ViewUserUseAsset)