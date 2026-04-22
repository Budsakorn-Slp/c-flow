import base64 from 'base-64'
import Cookies from 'js-cookie'

export const TOKEN = 'token'
export const EXPIRES_ON = 'expires_on'
export const EXPIRES_DATE = 'expires_date'
export const USER_ID = 'user_id'
export const EMP_ID = 'emp_id'
export const FULL_NAME = 'fullname'
export const ROLE = 'role'
export const EMAIL = 'email'
export const O365_TOKEN = 'o365_token'
export const USER_IMAGE = 'user_image'
export const DEVICE_ADMIN = 'DEVICE_ADMIN'
export const IS_ADMIN = 'is_admin'
export const STATION_DISPLAY = 'station_display'
export const PICKING_DISPLAY = 'picking_display'
export const REPORT_AS_FINISH_DISPLAY = 'report_as_finish_display'
export const JOB_CARD_DISPLAY = 'job_card_display'
export const WARE_HOUSE_DISPLAY = 'ware_house_display'
export const STATION_NAME_DISPLAY = 'station_name_display'
export const DISPLAY_SETTINGS = 'display_settings'
export const DEVICE_ID = 'deviceId'
export const DEVICE_NAME = 'deviceName'

export const DISPLAY_NAME = 'display_name'
export const TABLE_NAME_ACTIVE = 'table_name_active'
export const URL_INCOMING = 'url_incoming'
export const FULL_NAME_TH = 'fullnameTh'
export const FULL_NAME_EN = 'fullnameEn'
export const DELEGATE_TO_ME = 'delegateToMe'
export const DATA_AREA = 'area'

function getCookie(key) {
    try {
        const value = Cookies.get(key)
        let setValue = ''

        if (value && typeof value === 'string') {
            setValue = base64.decode(value)
        }

        return setValue
    } catch (error) {
        return null
    }
}

function setCookie(key, value, expires) {
    const valueToString = String(value)
    let setValue = ''
    if (typeof valueToString === 'string') {
        setValue = base64.encode(valueToString)
    }
    if (expires && typeof expires === 'number' && expires > 0) {
        Cookies.set(key, setValue, { expires: expires })
    } else {
        Cookies.set(key, setValue)
    }
}

function removeCookie(key) {
    Cookies.remove(key)
}
export function authenticationDevice(responseData) {
    const {
        data: { token, expiresOn, expiresDate, name, deviceId }
    } = responseData
    clearToken()
    setCookie(FULL_NAME, null)
    setCookie(EMAIL, null)
    setCookie(USER_ID, null)

    setCookie(TOKEN, token)
    setCookie(EXPIRES_DATE, expiresDate)
    setCookie(EXPIRES_ON, expiresOn)
    setCookie(DEVICE_ADMIN, true)
    setCookie(IS_ADMIN, true)
    setCookie(DEVICE_ID, deviceId)
    setCookie(DEVICE_NAME, name)
}

export function setDataArea(area) {
    console.log('area', area)
    setCookie(DATA_AREA, area)
}
export function getDataArea() {
    return getCookie(DATA_AREA)
}
export function authentication(dataAuth) {
    const {
        user: {
            email,
            fullName,
            id,
            deviceAdmin,
            isAdmin,
            imageUrl,
            firstNameEN,
            firstNameTH,
            lastNameEN,
            lastNameTH,
            username,
            delegateToMeIds,
        },
        dataArea,
        token,
        expiresDate,
        expiresOn
    } = dataAuth
    clearToken()
    const fullnameEn = `${firstNameEN} ${lastNameEN}`
    const fullnameTh = `${firstNameTH} ${lastNameTH}`
    setCookie(FULL_NAME, fullName)
    setCookie(FULL_NAME_TH, btoa(unescape(encodeURIComponent(fullnameTh))))
    setCookie(FULL_NAME_EN, btoa(unescape(encodeURIComponent(fullnameEn))))
    // setCookie(FULL_NAME_EN, fullnameEn)
    setCookie(EMAIL, email)
    setCookie(USER_ID, id)
    setCookie(USER_ID, id)
    setCookie(DATA_AREA, dataArea)

    setCookie(TOKEN, token)
    setCookie(EXPIRES_DATE, expiresDate)
    setCookie(EXPIRES_ON, expiresOn)
    setCookie(DEVICE_ADMIN, deviceAdmin)
    setCookie(IS_ADMIN, isAdmin)
    setCookie(DISPLAY_NAME, username)
    setCookie(USER_IMAGE, imageUrl)
    setCookie(DELEGATE_TO_ME, JSON.stringify(delegateToMeIds))
}
export function setO365TokenCookie(data) {
    setCookie(O365_TOKEN, data)
}
export function getO365Token() {
    return getCookie(O365_TOKEN)
}

export function setUserImageCookie(data) {
    setCookie(USER_IMAGE, data)
}
export function getUserImageCookie() {
    return getCookie(USER_IMAGE)
}
export function clearUserImage() {
    return removeCookie(USER_IMAGE)
}
export function clearToken() {
    removeCookie(TOKEN)
    removeCookie(DATA_AREA)
    removeCookie(EXPIRES_DATE)
    removeCookie(USER_ID)
    removeCookie(FULL_NAME)
    removeCookie(FULL_NAME_TH)
    removeCookie(FULL_NAME_EN)
    removeCookie(EMAIL)
    removeCookie(IS_ADMIN)
    removeCookie(DEVICE_ADMIN)
    removeCookie(URL_INCOMING)
    removeCookie(DEVICE_ID)
    removeCookie(DEVICE_ADMIN)
    removeCookie(DEVICE_NAME)
    removeCookie(DELEGATE_TO_ME)
}

export function getAllCookies() {
    return {
        [TOKEN]: getCookie(TOKEN),
        [EXPIRES_ON]: getCookie(EXPIRES_ON),
        [EXPIRES_DATE]: getCookie(EXPIRES_DATE),
        [USER_ID]: getCookie(USER_ID),
        [DEVICE_ADMIN]: getCookie(DEVICE_ADMIN),
        [IS_ADMIN]: getCookie(IS_ADMIN),
        [DELEGATE_TO_ME]: getCookie(DELEGATE_TO_ME)
    }
}

export function getToken() {
    return getCookie(TOKEN)
}
export function getDelegateToMe() {
    return getCookie(DELEGATE_TO_ME)
}

export function getFullName() {
    return { [FULL_NAME_TH]: getCookie(FULL_NAME_TH), [FULL_NAME_EN]: getCookie(FULL_NAME_EN) }
}

export function getDeviceId() {
    return getCookie(DEVICE_ID)
}
export function getDeviceInfoCookie() {
    return {
        DEVICE_NAME: getCookie(DEVICE_NAME),
        DEVICE_ADMIN: getCookie(DEVICE_ADMIN),
        DEVICE_ID: getCookie(DEVICE_ID)
    }
}

export function getRole() {
    return getCookie(ROLE)
}

export function getExpireDate() {
    return getCookie(EXPIRES_DATE)
}

export function getDeviceAdmin() {
    return getCookie(DEVICE_ADMIN)
}

export function getIsAdmin() {
    return getCookie(IS_ADMIN)
}

export function authenticationEmpMode(dataAuth, isRemember) {
    const {
        user: { email, empId, fullName, id },
        token,
        expiresDate,
        expiresOn
    } = dataAuth.data

    clearToken()
    setCookie(FULL_NAME, fullName)
    setCookie(EMAIL, email)
    setCookie(USER_ID, id)
    setCookie(EMP_ID, empId)
    setCookie(TOKEN, token)
    setCookie(EXPIRES_DATE, expiresDate)
    setCookie(EXPIRES_ON, expiresOn)
    // setCookie(DEVICE_ADMIN, deviceAdmin)
    // setCookie(IS_ADMIN, isAdmin)
}

//getAllCokiesDisplay
export function getAllCookiesDisplay() {
    return {
        [STATION_DISPLAY]: getCookie(STATION_DISPLAY),
        [PICKING_DISPLAY]: getCookie(PICKING_DISPLAY),
        [REPORT_AS_FINISH_DISPLAY]: getCookie(REPORT_AS_FINISH_DISPLAY),
        [JOB_CARD_DISPLAY]: getCookie(JOB_CARD_DISPLAY),
        [WARE_HOUSE_DISPLAY]: getCookie(WARE_HOUSE_DISPLAY),
        [USER_ID]: getCookie(USER_ID),
        [EMP_ID]: getCookie(EMP_ID),
        [FULL_NAME]: getCookie(FULL_NAME),
        [STATION_NAME_DISPLAY]: getCookie(STATION_NAME_DISPLAY),
        [DISPLAY_NAME]: getCookie(DISPLAY_NAME),
        [TABLE_NAME_ACTIVE]: getCookie(TABLE_NAME_ACTIVE),
        [USER_IMAGE]: getCookie(USER_IMAGE),
        [DELEGATE_TO_ME]: getCookie(DELEGATE_TO_ME)
    }
}

//set all cookie display
export function setCookieDisplay(data) {
    const { stationDisplay, pickingDisplay, reportAsFinishDisplay, jobCardDisplay, warehouseDisplay, stationName } = data
    setCookie(STATION_DISPLAY, stationDisplay)
    setCookie(PICKING_DISPLAY, pickingDisplay)
    setCookie(REPORT_AS_FINISH_DISPLAY, reportAsFinishDisplay)
    setCookie(JOB_CARD_DISPLAY, jobCardDisplay)
    setCookie(WARE_HOUSE_DISPLAY, warehouseDisplay)
    setCookie(STATION_NAME_DISPLAY, stationName)
}

//clear all cookie display
export function clearCookieDisplay() {
    removeCookie(STATION_DISPLAY)
    removeCookie(PICKING_DISPLAY)
    removeCookie(REPORT_AS_FINISH_DISPLAY)
    removeCookie(JOB_CARD_DISPLAY)
    removeCookie(WARE_HOUSE_DISPLAY)
    removeCookie(STATION_NAME_DISPLAY)
    removeCookie(USER_ID)
    removeCookie(EMP_ID)
    removeCookie(FULL_NAME)
    removeCookie(FULL_NAME_TH)
    removeCookie(FULL_NAME_EN)
    removeCookie(DISPLAY_NAME)
    removeCookie(TABLE_NAME_ACTIVE)
    removeCookie(USER_IMAGE)
}

export function setDisplayName(name) {
    setCookie(DISPLAY_NAME, name)
}

export function getDisplayName() {
    return {
        [DISPLAY_NAME]: getCookie(DISPLAY_NAME)
    }
}

export function setTableNameActive(name) {
    setCookie(TABLE_NAME_ACTIVE, name)
}

export function getTableNameActive() {
    return {
        [TABLE_NAME_ACTIVE]: getCookie(TABLE_NAME_ACTIVE)
    }
}
export function setUrlIncoming(data) {
    setCookie(URL_INCOMING, data)
}
export function getUrlIncoming() {
    return getCookie(URL_INCOMING)
}
