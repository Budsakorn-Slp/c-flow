/* eslint-disable array-callback-return */
import React from 'react'
import { t, translate } from 'react-switch-lang'
import { Form, Input } from 'semantic-ui-react'
import { checkArrayAlready, calFuelConsumption } from '../../../../../constant'
import Icon from '@mdi/react'
import { mdiTrashCan } from '@mdi/js'
import dayjs from 'dayjs'
import ApprovalFlowSelection from '../../components/approvalFlowSelection'
import TextEditor from '../../components/textEditor'
import CommentDocumentList from '../../components/commentDocumentList'
import UploadSingleFile from '../../uploadSingleFile'
class VehicleReimbursementDocuments extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            transportDate: '',
            transportCode: '',
            codeUser: '',
            dataProject: '',
            dataAgency: '',
            agencyCode: '',
            dataTypeCar: '',
            isChargeProjectCost: '01',
            typeCars: [],
            types: [
                { nameTh: 'เดินทางทั่วไป', nameEn: 'Normal transport', id: '01', isChargeProjectCost: false },
                {
                    nameTh: 'เดินทางในโครงการ',
                    nameEn: 'Charge with project transport',
                    id: '02',
                    isChargeProjectCost: false
                }
            ],
            typeFuel: checkArrayAlready(props.oilTypeOption.datas) ? props.oilTypeOption.datas : [],
            transportObjective: '',
            carLicense: '',
            fuelPricePerLite: 0,
            fuelConsumption: 0,
            totalFuelPrice: 0,
            parkingFee: 0,
            tollwayFee: 0,
            easyPassFee: 0,
            totalPrice: 0,
            dataTaxi: '',
            dataReceiptPetrol: '',
            dataFile: [],
            file: {},
            personal: true,
            company: false,
            taxi: false,
            transportTypeId: '',
            locations: [
                {
                    startLocation: '',
                    endLocation: '',
                    startMile: 0,
                    endMile: 0
                }
            ],
            arrayFile: [
                {
                    dataFileStartMile: [],
                    dataFileEndMile: []
                }
            ],
            fileStartMile: [],
            fileEndMile: [],
            isDefault: true,
            totalDistance: 0,
            oilTypeId: '',
            objectOil: {},
            approvalFlowUser: [],
            canEdit: true,
            depreciation: 0
        }
    }

    onChange = (e, { name, value }) => {
        this.setState({ [name]: value }, () => {
            this.onReceiveDataButton()
            this.calculateTotal()
        })
        if (name === 'oilTypeId') {
            this.setObjectOil(value)
        }
    }
    onChangeDate = (e, { name, value }) => {
        let date = value ? dayjs(value).format('YYYY-MM-DD') : dayjs().format('YYYY-MM-DD')
        this.setState({ [name]: date })
        this.props.callOilDate(date)
    }
    calculateTotal = () => {
        let summary = 0
        checkArrayAlready(this.state.locations) &&
            this.state.locations.map((e) => {
                summary = e.endMile - e.startMile + summary
            })
        let total = this.state.fuelConsumption * summary

        this.setState(
            {
                // fuelConsumption: fuelConsumption,
                totalFuelPrice: total.toFixed(2)
            },
            () => {
                this.onReceiveDataButton()
            }
        )
    }
    onChangeRadioCar = (id, code) => {
        this.setState({ transportTypeId: id, transportCode: code }, () => {
            this.onReceiveDataButton()
        })
    }
    addRow = () => {
        let emptyObj = {
            startLocation: '',
            endLocation: '',
            startMile: '',
            endMile: '',
            dataDistance: '',
            totalDistance: '',
            dataFileStartMile: {},
            dataFileEndMile: {}
        }
        let setArray = this.state.locations
        setArray.push(emptyObj)
        this.setState({ locations: setArray }, () => {
            this.onReceiveDataButton()
        })
    }
    deleteRow = (i) => {
        let setArray = this.state.locations
        setArray.splice(i, 1)
        this.setState({ locations: setArray }, () => {
            this.onReceiveDataButton()
        })
    }
    onChangeItemDataStart = (e, i) => {
        let receiveValue = this.state.locations
        receiveValue[i].startLocation = e.target.value
        receiveValue.forEach((el, index) => {
            if (index === i) {
                el.startLocation = e.target.value
            }
        })
        this.setState({ locations: receiveValue }, () => {
            this.onReceiveDataButton()
        })
    }
    onChangeItemInLocations = (e, i) => {
        let receiveValue = this.state.locations
        let depreciation = this.state.depreciation
        receiveValue[i][e.target.name] = e.target.value
        let summary = 0
        receiveValue.map((e) => {
            summary = e.endMile - e.startMile + summary
        })
        let fuelConsumption = this.state.objectOil ? calFuelConsumption(this.state.objectOil.price, depreciation) : 0
        let total = fuelConsumption * summary

        this.setState({ locations: receiveValue, totalDistance: summary, totalFuelPrice: total.toFixed(2) }, () => {
            this.onReceiveDataButton()
        })
    }
    setUserApprovalList = (datas) => {
        this.setState({ setDataApprovalFlow: datas }, () => {
            this.onReceiveDataButton()
        })
    }
    setObjectOil = (id) => {
        let objectOil = checkArrayAlready(this.props.oilTypeOption.datas) ? this.props.oilTypeOption.datas.filter((e) => e.oilTypeId === id) : []
        let depreciation = checkArrayAlready(this.props.oilTypeOption)
            ? this.props.oilTypeOption.depreciation
                ? this.props.oilTypeOption.depreciation
                : 0
            : 0
        let updateObjectOil = checkArrayAlready(objectOil) ? objectOil[0] : {}
        let summary = 0
        checkArrayAlready(this.state.locations) &&
            this.state.locations.map((e) => {
                summary = e.endMile - e.startMile + summary
            })
        let fuelPricePerLite = updateObjectOil ? updateObjectOil.price : 0
        let fuelConsumption = objectOil ? calFuelConsumption(fuelPricePerLite, depreciation) : 0
        if (isNaN(fuelConsumption)) fuelConsumption = 0
        let total = fuelConsumption * summary
        this.setState(
            {
                objectOil: updateObjectOil,
                fuelPricePerLite: fuelPricePerLite,
                fuelConsumption: fuelConsumption,
                depreciation: depreciation,
                totalFuelPrice: total.toFixed(2)
            },
            () => {
                this.onReceiveDataButton()
            }
        )
    }

    onReceiveDataButton = () => {
        this.props.onReceiveDataButton(this.state)
    }
    onChangeEditor = (value) => {
        this.setState({ transportObjective: value }, () => {
            this.onReceiveDataButton()
        })
    }
    componentDidUpdate(prevProps) {
        if (
            prevProps.documentByID.id !== this.props.documentByID.id ||
            (!this.props.isCreate ? this.state.canEdit !== prevProps.documentByID.canEdit : false)
        ) {
            this.setDefaultData()
        }
    }
    addViewer = (userID) => {
        this.props.addViewer(userID)
    }
    onClickDeleteViewer = (userID) => {
        this.props.onClickDeleteViewer(userID)
    }
    onUploadFileStartLocation = (file) => {
        if (file && file.base64) {
            let idx = file.indexItem
            let locations = this.state.locations
            locations[idx].startBase64 = file.base64
            this.setState({ locations: locations })
        }
    }
    onUploadFileEndLocation = (file) => {
        if (file && file.base64) {
            let idx = file.indexItem
            let locations = this.state.locations
            locations[idx].endBase64 = file.base64
            this.setState({ locations: locations })
        }
    }
    setDefaultData = () => {
        const { documentByID, isCreate } = this.props
        let transportType = checkArrayAlready(this.props.transpotTypeOption) ? this.props.transpotTypeOption : []
        let transportTypeId = checkArrayAlready(this.props.transpotTypeOption) ? this.props.transpotTypeOption[0].id : ''
        let typeFuel = checkArrayAlready(this.props.oilTypeOption.datas) ? this.props.oilTypeOption.datas : []
        let oilTypeId = ''
        if (!isCreate && documentByID && documentByID.document) {
            oilTypeId = documentByID.document.oilTypeId
        } else {
            oilTypeId = checkArrayAlready(this.props.oilTypeOption.datas) ? this.props.oilTypeOption.datas[0].oilTypeId : ''
        }

        this.setState(
            {
                isDefault: false,
                typeFuel: typeFuel,
                typeCars: transportType,
                canEdit: !isCreate ? documentByID.canEdit : true,
                transportTypeId: !isCreate && documentByID && documentByID.document ? documentByID.document.transportTypeId : transportTypeId,
                transportObjective: !isCreate && documentByID && documentByID.document ? documentByID.document.transportObjective : '',
                projectId: !isCreate && documentByID && documentByID.document ? documentByID.document.projectId : null,
                isChargeProjectCost: !isCreate && documentByID && documentByID.document ? (documentByID.document.projectId ? '02' : '01') : '01',
                locations:
                    !isCreate && documentByID && documentByID.document
                        ? documentByID.document.locations
                        : [
                              {
                                  startLocation: '',
                                  endLocation: '',
                                  startMile: 0,
                                  endMile: 0
                              }
                          ],
                oilTypeId: oilTypeId,
                carLicense: !isCreate && documentByID && documentByID.document ? documentByID.document.carLicense : null,
                totalDistance: !isCreate && documentByID && documentByID.document ? documentByID.document.totalDistance : 0,
                totalFuelPrice: !isCreate && documentByID && documentByID.document ? documentByID.document.totalFuelPrice : 0,
                parkingFee: !isCreate && documentByID && documentByID.document ? documentByID.document.parkingFee : 0,
                tollwayFee: !isCreate && documentByID && documentByID.document ? documentByID.document.tollwayFee : 0,
                easyPassFee: !isCreate && documentByID && documentByID.document ? documentByID.document.easyPassFee : 0,
                totalPrice: !isCreate && documentByID && documentByID.document ? documentByID.document.totalPrice : 0,
                transportDate:
                    !isCreate && documentByID && documentByID.document
                        ? dayjs(documentByID.document.transportDate).format('YYYY-MM-DD')
                        : dayjs().format('YYYY-MM-DD')
            },
            () => {
                this.setObjectOil(oilTypeId)
                this.onReceiveDataButton()
                if (!isCreate && documentByID && documentByID.document) {
                    this.props.callOilDate(this.state.transportDate)
                }
            }
        )
    }
    render() {
        const {
            transportDate,
            typeCars,
            types,
            isChargeProjectCost,
            typeFuel,
            transportObjective,
            oilTypeId,
            carLicense,
            fuelPricePerLite,
            fuelConsumption,
            totalFuelPrice,
            parkingFee,
            tollwayFee,
            easyPassFee,
            dataReceiptPetrol,
            dataTaxi,
            transportTypeId,
            personal,
            company,
            taxi,
            locations,
            isDefault,
            totalDistance,
            canEdit
        } = this.state
        const { isThLanguage, isCreate, document, documentByID, allUser, canEditDocument } = this.props
        isDefault && this.setDefaultData()
        return (
            <React.Fragment>
                <div className="mainForm">
                    <div className="secondForm">
                        <Form>
                            <div className="lg:w-[20%] w-[40%]">
                                <Form.Field
                                    control={Input}
                                    label={t('fnTransport.dateOfTransport')}
                                    type="date"
                                    name="transportDate"
                                    value={transportDate}
                                    onChange={this.onChangeDate}
                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                    placeholder="dd-mm-yyyy"
                                />
                            </div>
                            <br></br>
                            <div>
                                <div>
                                    <Form.Field>
                                        <label>{t('fnTransport.typeOfVehicle')}</label>
                                        {typeCars && Array.isArray(typeCars) ? (
                                            <React.Fragment>
                                                {typeCars.map((c, i) => (
                                                    <Form.Radio
                                                        label={isThLanguage ? c.nameTh : c.nameEn}
                                                        name="transportTypeId"
                                                        value={c.id}
                                                        onChange={(e) => this.onChangeRadioCar(c.id, c.code)}
                                                        checked={transportTypeId === c.id}
                                                        key={i}
                                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                                    />
                                                ))}
                                            </React.Fragment>
                                        ) : (
                                            <React.Fragment></React.Fragment>
                                        )}
                                    </Form.Field>
                                </div>
                            </div>
                            <br></br>
                            <div>
                                <Form.Field>
                                    <label>{t('fnTransport.typeOfTransport')}</label>
                                    {types && Array.isArray(types) ? (
                                        <React.Fragment>
                                            {types.map((t, i) => (
                                                <Form.Radio
                                                    label={isThLanguage ? t.nameTh : t.nameEn}
                                                    name="isChargeProjectCost"
                                                    value={t.id}
                                                    onChange={this.onChange}
                                                    checked={isChargeProjectCost === t.id}
                                                    key={i}
                                                    disabled={!canEdit || (!isCreate && canEditDocument)}
                                                />
                                            ))}
                                        </React.Fragment>
                                    ) : (
                                        <React.Fragment></React.Fragment>
                                    )}
                                </Form.Field>
                            </div>
                            <div className="mt-8">
                                {checkArrayAlready(locations) &&
                                    locations.map((value, i) => {
                                        return (
                                            <React.Fragment>
                                                <div className="doc-card">
                                                    <div className="flex items-center justify-between">
                                                        <h3>
                                                            {t('fnTransport.location')} {i > 0 ? i + 1 : ''}
                                                        </h3>
                                                        <button
                                                            onClick={() => locations.length > 1 && this.deleteRow(i)}
                                                            disabled={!canEdit || (!isCreate && canEditDocument)}
                                                        >
                                                            <Icon
                                                                disabled={locations.length <= 1}
                                                                path={mdiTrashCan}
                                                                className="text-red-500  hover:cursor-pointer"
                                                                size={'28px'}
                                                            />
                                                        </button>
                                                    </div>
                                                    <hr className="my-4" />
                                                    <div className="flex flex-wrap mt-2">
                                                        <div className="flex-1 mx-1">
                                                            <Form.Field
                                                                label={t('fnTransport.locationFrom')}
                                                                control={Input}
                                                                name="startLocation"
                                                                placeholder={t('fnTransport.locationFrom')}
                                                                value={value.startLocation}
                                                                disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                onChange={(e) => this.onChangeItemInLocations(e, i)}
                                                            />
                                                        </div>
                                                        <div className="flex-1 mx-1">
                                                            <Form.Field
                                                                label={t('fnTransport.locationTo')}
                                                                control={Input}
                                                                name="endLocation"
                                                                placeholder={t('fnTransport.locationTo')}
                                                                value={value.endLocation}
                                                                disabled={!canEdit || (!isCreate && canEditDocument)}
                                                                onChange={(e) => this.onChangeItemInLocations(e, i)}
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="flex flex-wrap mt-2">
                                                        <div className="flex-1 mx-1">
                                                            <Form.Field
                                                                label={t('fnTransport.mileStart')}
                                                                control={Input}
                                                                type="number"
                                                                name="startMile"
                                                                placeholder={t('fnTransport.mileStart')}
                                                                value={value.startMile}
                                                                onChange={(e) => this.onChangeItemInLocations(e, i)}
                                                                disabled={!canEdit || (!isCreate && canEditDocument)}
                                                            />
                                                        </div>
                                                        <div className="flex-1 mx-1">
                                                            <Form.Field
                                                                label={t('fnTransport.mileEnd')}
                                                                type="number"
                                                                control={Input}
                                                                name="endMile"
                                                                placeholder={t('fnTransport.mileEnd')}
                                                                value={value.endMile}
                                                                onChange={(e) => this.onChangeItemInLocations(e, i)}
                                                                disabled={!canEdit || (!isCreate && canEditDocument)}
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="flex flex-wrap mt-2">
                                                        <div className="flex-1 mx-1">
                                                            <label className="text-xl font-semibold">{t('fnTransport.startBase64')}</label>
                                                            {(canEdit || !isCreate) && value.startBase64 ? (
                                                                <img src={value.startBase64} alt="StartLocationImageMile" className="w-24 py-4" />
                                                            ) : null}
                                                            {isCreate || !canEditDocument ? (
                                                                <UploadSingleFile setData={this.onUploadFileStartLocation} indexItem={i} />
                                                            ) : null}
                                                        </div>
                                                        <div className="flex-1 mx-1">
                                                            <label className="text-xl font-semibold">{t('fnTransport.endBase64')}</label>
                                                            {(canEdit || !isCreate) && value.endBase64 ? (
                                                                <img src={value.endBase64} alt="EndLocationImageMile" className="w-24 py-4" />
                                                            ) : null}
                                                            {isCreate || !canEditDocument ? (
                                                                <UploadSingleFile setData={this.onUploadFileEndLocation} indexItem={i} />
                                                            ) : null}
                                                        </div>
                                                    </div>
                                                </div>
                                            </React.Fragment>
                                        )
                                    })}
                                <div className="flex items-center justify-end">
                                    <Form.Field
                                        label={t('fnTransport.totalRang')}
                                        type="number"
                                        control={Input}
                                        placeholder={t('fnTransport.totalRang')}
                                        inline
                                        value={totalDistance}
                                        className="!mb-0"
                                        disabled
                                    />
                                    <button
                                        onClick={() => this.addRow()}
                                        className="baseBtn add"
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    >
                                        {t('all.add')}
                                    </button>
                                </div>
                            </div>
                            <br></br>
                            <div>
                                <Form.Group grouped>
                                    <TextEditor
                                        title={t('fnTransport.transportReason')}
                                        name="transportObjective"
                                        value={transportObjective}
                                        onChangeEditor={this.onChangeEditor}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                </Form.Group>
                            </div>
                            <div className="mt-8">
                                <label>{t('fnTransport.typeOfOil')}</label>
                                <Form.Group>
                                    <div className="flex flex-col mt-2 ml-2">
                                        {checkArrayAlready(typeFuel) &&
                                            typeFuel.map((t, i) => {
                                                return (
                                                    <Form.Radio
                                                        label={isThLanguage ? t.nameTh : t.nameEn}
                                                        name="oilTypeId"
                                                        value={t.oilTypeId}
                                                        onChange={this.onChange}
                                                        checked={oilTypeId === t.oilTypeId}
                                                        key={i}
                                                        className="!mb-2"
                                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                                    />
                                                )
                                            })}
                                    </div>
                                </Form.Group>
                            </div>
                            <br></br>
                            <div className="flex flex-wrap">
                                <div className="lg:w-[20%] w-[40%]">
                                    <Form.Field
                                        label={t('fnTransport.vehicleRegistrationNumber')}
                                        control={Input}
                                        name="carLicense"
                                        placeholder={t('fnTransport.vehicleRegistrationNumber')}
                                        value={carLicense}
                                        onChange={this.onChange}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                </div>
                                {personal ? (
                                    <div className="lg:w-[20%] w-[40%] mx-[1%]">
                                        <Form.Field
                                            type="number"
                                            disabled
                                            label={t('fnTransport.totalDistance')}
                                            control={Input}
                                            name="totalDistance"
                                            placeholder={t('fnTransport.totalDistance')}
                                            value={totalDistance}
                                        />
                                    </div>
                                ) : (
                                    ''
                                )}
                            </div>
                            <br></br>
                            {personal ? (
                                <div className="flex flex-wrap">
                                    <div className="lg:w-[20%] w-[40%]">
                                        <Form.Field
                                            disabled
                                            label={t('fnTransport.oilPricePerLiter')}
                                            control={Input}
                                            name="fuelPricePerLite"
                                            placeholder={t('fnTransport.oilPricePerLiter')}
                                            value={fuelPricePerLite}
                                        />
                                    </div>
                                    <div className="lg:w-[20%] w-[40%] mx-[1%]">
                                        <Form.Field
                                            label={t('fnTransport.oilRate')}
                                            control={Input}
                                            name="fuelConsumption"
                                            placeholder={t('fnTransport.oilRate')}
                                            value={fuelConsumption}
                                            onChange={this.onChange}
                                            disabled={!canEdit || (!isCreate && canEditDocument)}
                                        />
                                    </div>
                                    <div className="lg:w-[20%] w-[40%]">
                                        <Form.Field
                                            disabled
                                            label={t('fnTransport.oilPriceTotal')}
                                            control={Input}
                                            name="totalFuelPrice"
                                            placeholder={t('fnTransport.oilPriceTotal')}
                                            value={totalFuelPrice}
                                            onChange={this.onChange}
                                        />
                                    </div>
                                </div>
                            ) : (
                                ''
                            )}
                            <br></br>
                            <div className="flex flex-wrap">
                                <div className="lg:w-[20%] w-[40%]">
                                    <Form.Field
                                        label={t('fnTransport.parkingFee')}
                                        control={Input}
                                        name="parkingFee"
                                        placeholder={t('fnTransport.parkingFee')}
                                        value={parkingFee}
                                        onChange={this.onChange}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                </div>
                                <div className="lg:w-[20%] w-[40%] mx-[1%]">
                                    <Form.Field
                                        label={t('fnTransport.tollwayFee')}
                                        control={Input}
                                        name="tollwayFee"
                                        placeholder={t('fnTransport.tollwayFee')}
                                        value={tollwayFee}
                                        onChange={this.onChange}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                </div>
                                <div className="lg:w-[20%] w-[40%]">
                                    <Form.Field
                                        label={t('fnTransport.ezPassPrice')}
                                        control={Input}
                                        name="easyPassFee"
                                        placeholder={t('fnTransport.ezPassPrice')}
                                        value={easyPassFee}
                                        onChange={this.onChange}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                </div>
                                {company ? (
                                    <div className="lg:w-[20%] w-[40%] mx-[1%]">
                                        <Form.Field
                                            label={t('fnTransport.receiptOilPrice')}
                                            control={Input}
                                            name="dataReceiptPetrol"
                                            placeholder={t('fnTransport.receiptOilPrice')}
                                            value={dataReceiptPetrol}
                                            onChange={this.onChange}
                                            disabled={!canEdit || (!isCreate && canEditDocument)}
                                        />
                                    </div>
                                ) : (
                                    ''
                                )}
                                {taxi ? (
                                    <div className="lg:w-[20%] w-[40%] mx-[1%]">
                                        <Form.Field
                                            label={t('fnTransport.taxiPrice')}
                                            control={Input}
                                            name="dataTaxi"
                                            placeholder={t('fnTransport.taxiPrice')}
                                            value={dataTaxi}
                                            onChange={this.onChange}
                                            disabled={!canEdit || (!isCreate && canEditDocument)}
                                        />
                                    </div>
                                ) : (
                                    ''
                                )}
                            </div>
                            <br></br>
                            <div className="lg:w-[20%] w-[40%]">
                                <Form.Field
                                    disabled
                                    type="number"
                                    label={t('fnTransport.totalPrice')}
                                    control={Input}
                                    name="totalPrice"
                                    placeholder={t('fnTransport.totalPrice')}
                                    value={parseFloat(totalFuelPrice) + parseFloat(parkingFee) + parseFloat(easyPassFee) + parseFloat(tollwayFee)}
                                    // onChange={this.onChange}
                                />
                            </div>
                            <hr className="my-10 w-full h-[2px] border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 " />
                            {!isCreate && (
                                <div>
                                    <CommentDocumentList
                                        onClickDeleteViewer={this.onClickDeleteViewer}
                                        isCreate={isCreate}
                                        users={allUser}
                                        documentData={documentByID}
                                        addViewer={this.addViewer}
                                        disabled={!canEdit || (!isCreate && canEditDocument)}
                                    />
                                    <hr className="my-10 w-full h-[2px] border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-25 " />
                                </div>
                            )}
                            {/* <div>
                                <div>
                                    <UploadFileFormByForm
                                        setData={this.onSetFile}
                                        onClickAddFile={this.onClickAddFile}
                                        dataTable={dataFile}
                                        delFile={this.delFile}
                                    />
                                </div>
                            </div> */}
                            <ApprovalFlowSelection
                                isCreate={isCreate}
                                users={allUser}
                                documentData={documentByID}
                                approvalFlow={document}
                                setUserApprovalList={this.setUserApprovalList}
                                disabled={!canEdit || (!isCreate && canEditDocument)}
                            />
                        </Form>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}
export default translate(VehicleReimbursementDocuments)
