import moment from 'moment';
import store from '../store';

export function formatDate(date) {
    const commonDateFormat = store.getters['common/getCommonDateFormat'];

    if (date === "0001-01-01T00:00:00") return "";
    return moment(date).format(commonDateFormat);
}

export function formatDateWithTime(date) {
    const commonDateFormatWithTime = store.getters['common/getCommonDateFormatWithTime'];

    if (date === "0001-01-01T00:00:00") return "";
    return moment(date).format(commonDateFormatWithTime);
}

export function formatDateWithFormat(date, format) {
    if (date === "0001-01-01T00:00:00") return "";
    return moment(date).format(format);
}

export function numberWithCommas(x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function numberWithCommasAndDollarSign(x, roundValue = false) {
    if (roundValue)
        x = Math.round(x);

    return '$' + x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function delay(ms) {
    return new Promise(res => setTimeout(res, ms));
}