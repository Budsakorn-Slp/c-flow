import { useState, useEffect } from 'react';
import moment from 'moment';

export const DateTimeRealTime = (props) => {
    let [date, setDate] = useState(new Date());
    useEffect(() => {
        let timer = setInterval(() => setDate(new Date()), 1000);

        return function cleanup() {
            clearInterval(timer);
        };
    });

    let dateTime = (mode, startTime, setValue) => {
        // console.log("setValue", setValue)

        var dateShort = `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date
            .getFullYear()
            .toString()
            .padStart(2, '0')}`;
        // var timeShort = `${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`

        switch (mode) {
            case 'time':
                // setValue ? setValue("time", date.toLocaleTimeString('th')) : ""
                return date.toLocaleTimeString('th');
            case 'date':
                // setValue ? setValue("date", dateShort) : ""
                return dateShort;
            case 'all':
                // setValue ? setValue("all", `${dateShort} ${date.toLocaleTimeString('th')}`) : ""
                return `${dateShort} ${date.toLocaleTimeString('th')}`;
            case 'duration':
                // get unix seconds
                const began = moment(startTime).unix();
                const stopped = moment(date).unix();
                // find difference between unix seconds
                const difference = stopped - began;
                // apply to moment.duration
                const duration = moment.duration(difference, 'seconds');
                // then format the duration
                let day = duration.days();
                const d = day.toString().padStart(2, '0');
                const h = duration.hours().toString().padStart(2, '0');
                const m = duration.minutes().toString().padStart(2, '0');
                const s = duration.seconds().toString().padStart(2, '0');
                // setValue("duration", `${h}:${m}:${s}`)
                //setValue ? setValue("duration", `${h}:${m}:${s}`) : ""
                return `${day ? `${d} Day` : ''} ${h}:${m}:${s}`;
            default:
                break;
        }
    };

    const { mode, startTime, setValue } = props;
    return dateTime(mode, startTime, setValue);

    // <React.Fragment>
    //     {
    //         setData(dateTime(mode, startTime))
    //         dateTime(mode, startTime)
    //     }
    // </React.Fragment>
    // <div>
    //     <p> Time : {date.toLocaleTimeString()}</p>
    //     <p> Date : {date.toLocaleDateString()}</p>
    // </div>
};

export default DateTimeRealTime;
