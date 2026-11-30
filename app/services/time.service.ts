import { Car } from "../models/cars.model"
import { DayHour } from "../models/time.model"

export function calDayAndHour(
    startDate: Date | undefined,
    endDate: Date | undefined
): DayHour {
    if (startDate && endDate) {
        const diffMs = endDate.getTime() - startDate.getTime()

        if (diffMs <= 0) {
            return { days: 0, hours: 0 }
        }

        // คำนวณระยะเวลาทั้งหมดเป็นชั่วโมง และปัดขึ้น
        const totalHours = Math.ceil(diffMs / (1000 * 60 * 60))

        let days = Math.floor(totalHours / 24)
        let hours = totalHours % 24

        const endHour = endDate.getHours()

        // เพิ่มวันถ้าเกิน 8 ชม. / คืนรถเกิน 14.00
        if ((hours > 8 || endHour >= 14) && hours !== 0) {
            days++
            hours = 0
        }

        return { days, hours }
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