/* eslint-disable array-callback-return */

import { REQUEST_STATE } from './redux/types'
import { getLanguage } from 'react-switch-lang'
import dayjs from 'dayjs'
const dateTimeFormat = {
    dateDisplay: 'MMMM DD, YYYY',
    timeDisplay: 'HH:mm',
    dateTimeDisplay: 'MMMM DD, YYYY HH:mm',
    dateApi: 'YYYY-MM-DD',
    timeApi: 'HH:mm',
    dateTimeApi: 'YYYY-MM-DDTHH:mm'
}
const dataArea = [
    {
        name: 'CIB',
        value: 1
    },
    {
        name: 'BSS',
        value: 2
    }
]
const tabHeader = [
    {
        nameEN: 'Approval Flow',
        nameTH: 'ขั้นตอนการอนุมัติ',
        tab: 1
    },
    {
        nameEN: 'Action Log',
        nameTH: 'บันทึกการดำเนินการ',
        tab: 2
    },
    {
        nameEN: 'Comments',
        nameTH: 'ความเห็นเพิ่มเติม',
        tab: 3
    }
]
function generateCodeDocument(code) {
    let en = getLanguage() === 'en'
    switch (code) {
        case 'itReqAsset':
            return en ? 'IT Request Asset' : 'เอกสารขอสิทธิไอที'
        case 'fnWithdraw':
            return en ? 'Withdraw money request' : 'เอกสารใบเบิกเงิน'
        case 'hrLeaveOutsite':
            return en ? 'Approve to leave company' : 'เอกสารขออนุมัติเพื่อออกนอกบริษัท'
        case 'gnMemo':
            return en ? 'Memo' : 'เอกสาร Memo'
        case 'pcRegister':
            return en ? 'Purchase register' : 'เอกสารขอขึ้นทะเบียนผู้ขาย'
        case 'fnCustomerEntertain':
            return en ? 'Request customer entertain' : 'เอกสารขออนุมัติเลี้ยงรับรอง'
        case 'fnTransport':
            return en ? 'Withdraw transport cost' : 'เอกสารเบิกค่าพาหนะ'
        case 'fnCustomerCreditTerm':
            return en ? 'Requesting registration and requesting customers credit terms' : 'เอกสารขอขึ้นทะเบียนและขอเครดิตเทอมลูกค้า'
        case 'amTranfer':
            return en ? 'Transfer property' : 'เอกสารโอนย้ายทรัพย์สิน'
        case 'amCutoffAsset':
            return en ? 'Cut Property' : 'เอกสารตัดทรัพย์สิน'
        case 'amRequestAsset':
            return en ? 'Request Property' : 'เอกสารเบิกของธุรการ'
        case 'gnChangeWareHouse':
            return en ? 'Out Of Site Item Requisition' : 'ใบนำของออกบริษัท'
        case 'pcRequest':
            return en ? 'Purchase register' : 'เอกสารขอซื้อ'
        case 'proj':
            return en ? 'Project' : 'โปรเจ็ค'
        default:
            return '-'
    }
}
function generateStatusDocument(status) {
    let en = getLanguage() === 'en'
    switch (status) {
        case 'ASK-QUESTION':
            return !en ? 'ตรวจสอบข้อมูล' : 'Ask quest'
        case 'DRAFT':
            return !en ? 'แบบร่าง' : 'Draft'
        case 'IN-PROCESS':
            return !en ? 'กำลังดำเนินการ' : 'In progress'
        case 'APPROVE':
            return !en ? 'อนุมัติ' : 'Approve'
        case 'DONE':
            return !en ? 'สำเร็จ' : 'Done'
        case 'REJECT':
            return !en ? 'ปฏิเสธ' : 'Reject'
        case 'CANCEL':
            return !en ? 'ยกเลิก' : 'Cancel'
        case 'SUBMIT':
            return !en ? 'ยืนยันข้อมูล' : 'Submit'
        case 'WAITING':
            return !en ? 'รอดำเนินการ' : 'Waiting'
        default:
            break
    }
}
function checkRequestState(datas) {
    //เช็คค่า !== REQUEST_STATE ด้วยการส่งมาเป็น Array
    const even = datas.every((element) => element !== REQUEST_STATE)
    return even
}
function checkEqualRequestState(data) {
    //เช็คค่า !== REQUEST_STATE ด้วยการส่งมาเป็น Array
    return data === REQUEST_STATE
}
function checkRequestStateAndLoading(datas, loading) {
    const even = datas.every((element) => element !== REQUEST_STATE && !loading)
    return even
}
function checkArrayAlready(array) {
    //เช็คค่า Array ที่มีข้อมูล
    const even = array && array.length > 0 && Array.isArray(array)
    return even
}
function setDefaultUserDropdown(users) {
    // Set Dropdown User
    Array.isArray(users) &&
        users.length > 0 &&
        users.map((val) => {
            val.key = val.id
            val.text = val.fullNameTH
            val.value = val.id
        })
    return users
}
function setDefaultDropdown(datas) {
    // Set Dropdown Dropdown
    let en = getLanguage() === 'en'
    Array.isArray(datas) &&
        datas.length > 0 &&
        datas.map((val) => {
            val.key = val.id
            val.text = en ? val.nameEn : val.nameTh
            val.value = val.id
        })
    return datas
}
function setDataApprovalInTable(data, users) {
    // Set Data Approval ใน ตารางของ document
    let array = data.approveFlow
        ? data.approveFlow.filter((value, i) =>
              users.some((oneElement) => {
                  if (oneElement.id === value.userId) {
                      value.level = i + 1
                      value.empId = oneElement.empId
                      value.fullNameTH = oneElement.fullNameTH
                      value.team = oneElement.team
                  }
                  return value.userId === oneElement.id
              })
          )
        : []
    return array
}
function setOnlyIds(array, oldData) {
    // Set ID Selectd user dropdown
    let ids = checkArrayAlready(oldData) > 0 ? oldData : []
    Array.isArray(array) &&
        array.length > 0 &&
        array.map((val) => {
            ids.push(val.userId ? val.userId : val.id)
        })
    return ids
}
function diabledButton(array) {
    // Diabled ปุ่มด้วยการส่ง Array data ที่จะ validate
    const even = array.every((element) => element)
    return !even
}
function setIndexDataItemArray(array) {
    // Diabled ปุ่มด้วยการส่ง Array data ที่จะ validate
    array.map((e, i) => {
        e.index = i + 1
    })
    return array
}
function checkErrorInput(value) {
    return value
}
function calFuelConsumption(value, depreciation) {
    let result = value / 10 + depreciation
    return result
}
function formatDateYYYYMMDDConvert(date) {
    let result = dayjs(date, 'YYYYMMDD')
    let a = result.format('DD/MM/YYYY')
    return a
}
function validateEmail(email) {
    const emailRegex =
        /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    return emailRegex.test(email)
}
function statusColor(status) {
    switch (status) {
        case 'ASK-QUESTION':
            return 'bg-purple-400 '
        case 'DRAFT':
            return 'bg-gray-400 '
        case 'IN-PROCESS':
            return 'bg-blue-400 '
        case 'APPROVE':
            return 'bg-green-600 '
        case 'DONE':
            return 'bg-green-600 '
        case 'REJECT':
            return 'bg-red-600 '
        case 'CANCEL':
            return 'bg-orange-600 '
        case 'SUBMIT':
            return 'bg-blue-500 '
        case 'WAITING':
            return 'bg-cyan-500 '
        default:
            break
    }
}
const teamId = '648a89397ebd9209f85a2466'
const configVersion = 'v1.0.01'

export {
    dateTimeFormat,
    setDefaultUserDropdown,
    checkRequestState,
    checkArrayAlready,
    setDataApprovalInTable,
    setOnlyIds,
    diabledButton,
    setIndexDataItemArray,
    tabHeader,
    checkRequestStateAndLoading,
    checkEqualRequestState,
    generateCodeDocument,
    teamId,
    checkErrorInput,
    calFuelConsumption,
    formatDateYYYYMMDDConvert,
    generateStatusDocument,
    validateEmail,
    statusColor,
    setDefaultDropdown,
    dataArea,
    configVersion
}
