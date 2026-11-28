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
    approveStatusId: string
}