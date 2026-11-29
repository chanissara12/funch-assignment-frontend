import { Car } from "./cars.model"
import { User } from "./users.model"

export type RentRequest = {
    startDate: Date | undefined
    endDate: Date | undefined
    carId: number
    userId: number
}

export type CarRentApproval = {
    id: number
    carId: number
    userId: number
    startDate: Date
    endDate: Date
    hour: number
    day: number
    price: number
    rentAt: Date
    approvalStatusId: string

    cars: Car
    users: User
    approvalStatus: ApprovalStatus
}

export type ApprovalStatus = {
    id: string
    name: string
}

export type ChangeStatusRequest = {
    id: number
    status: string | null
}