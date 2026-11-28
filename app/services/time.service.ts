import { Car } from "../models/cars.model"
import { DayHour } from "../models/time.model"

export function calDayAndHour(startDate: Date | undefined, endDate: Date | undefined): DayHour {
    if (startDate != undefined && endDate != undefined) {
        let startHour = startDate.getHours()
        let endHour = endDate.getHours()
        let days = endDate.getDate() - startDate.getDate()
        let hours = Math.ceil(endHour - startHour)
        if (startHour > endHour) {
            days--
            hours = Math.ceil((24 - startHour) + endHour)
        }

        //เพิ่มวันถ้าเกิน 8 ชม / คืนรถเกิน 14.00 
        if (( hours > 8 || endHour > 14 ) && hours != 0) {
            days++
            hours = 0
        }
        return { days: days, hours: hours }
    }
    return { days: 0, hours: 0 }
}

export function calPrice(car: Car, days: number, hours: number) {
    return (days * car.perDayRentRate) + (hours * car.perHourRentRate)
}

export function setDate() {
    const now = new Date()
    now.setHours(now.getHours() + 1, 0, 0, 0)
    return now
}