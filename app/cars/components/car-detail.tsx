"use client"

import Image from "next/image"
import { Suspense, useEffect, useState } from "react"
import Loading from "@/app/loading"
import DateTimePicker from "@/app/components/time-picker"
import { Car } from "@/app/models/cars.model"
import { getCar } from "@/app/services/cars.service"
import { calDayAndHour, calPrice, setDate } from "@/app/services/time.service"
import ConfirmDialog from "@/app/components/confirm-dialog"
import { Button } from "@/components/ui/button"
import { redirect } from "next/navigation"
import { getProfile } from "@/app/services/users.service"
import { rent } from "@/app/services/rent.service"

type Props = {
    id: number
}

export default function CarDetailContent({ id }: Props) {
    const [car, setCar] = useState<Car>()
    const [pickupDate, setPickupDate] = useState<Date | undefined>(setDate)
    const [returnDate, setReturnDate] = useState<Date | undefined>(setDate)
    const [openDialog, setOpenDialog] = useState<boolean>(false)
    const [openLoginDialog, setOpenLoginDialog] = useState<boolean>(false)
    const [openSuccessDialog, setOpenSuccessDialog] = useState<boolean>(false)

    async function initCar() {
        try {
            const result = await getCar(id)
            setCar(result)
        } catch (error) {
            console.error("Failed to load cars:", error)
        }
    }

    async function handleConfirm() {
        setOpenDialog(false)
        const userProfile = await getProfile()

        if (userProfile != null) {
            const response = await rent({
                startDate: pickupDate,
                endDate: returnDate,
                carId: id,
                userId: userProfile.id
            })

            if (response) {
                setOpenSuccessDialog(true)
            }
        } else {
            setOpenLoginDialog(true)
        }
    }

    useEffect(() => {
        initCar()
    }, [])

    if (!car) {
        return <Loading />
    }

    return (
        <div className="grid grid-cols-2 m-16 gap-8">
            <Image
                src={car.imgSrc}
                alt={car.name}
                width={700}
                height={500}
            />
            <div className="flex flex-col gap-8">
                <div className="text-4xl">{car.name}</div>
                <div className="flex flex-col gap-4">
                    <DateTimePicker
                        label="Pickup Date"
                        value={pickupDate}
                        onChange={setPickupDate}
                    />

                    <DateTimePicker
                        label="Return Date"
                        value={returnDate}
                        onChange={setReturnDate}
                    />
                </div>

                <div className="grid grid-cols-2 items-center">
                    <div>
                        <div>Rental duration</div>
                        <div className="flex text-3xl items-center">
                            {calDayAndHour(pickupDate, returnDate).days} day {calDayAndHour(pickupDate, returnDate).hours} hour
                        </div>
                        
                    </div>
                    <div className="grid justify-center">
                        <div className="flex justify-center">Current Rental fee</div>
                        <div className="text-4xl">
                            {calPrice(
                                car,
                                calDayAndHour(pickupDate, returnDate).days,
                                calDayAndHour(pickupDate, returnDate).hours)} Baht
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 items-center">
                    <div>
                        <div>
                            Rental fee per hour {car.perHourRentRate} Baht
                        </div>
                        <div>
                            Rental fee per day {car.perDayRentRate} Baht
                        </div>
                    </div>
                    <Button className="w-full" size="lg" onClick={() => setOpenDialog(true)}>Rent</Button>
                </div>

                <div>
                    <div className="text-red-500">*Rentals exceeding 8 hours will be charged as a full day.</div>
                    <div className="text-red-500">*Vehicles returned after 14.00 will be charged as an additional rental day.</div>
                </div>
                <ConfirmDialog
                    title="Do you want to confirm?"
                    onConfirm={() => handleConfirm()}
                    open={openDialog}
                    onOpenChange={setOpenDialog}
                    actionLabel="Confirm" />
                <ConfirmDialog
                    title="You have to login"
                    onConfirm={() => redirect('/login')}
                    description="กรุณา login ก่อน"
                    open={openLoginDialog}
                    onOpenChange={setOpenLoginDialog}
                    actionLabel="Login" />
                <ConfirmDialog
                    title="Rent Success!"
                    onConfirm={() => redirect('/cars/my-rent-car')}
                    description="Do you want to go to your rented car page?"
                    open={openSuccessDialog}
                    onOpenChange={setOpenSuccessDialog}
                    actionLabel="Go to my rented car" />
            </div>
        </div>
    )
}