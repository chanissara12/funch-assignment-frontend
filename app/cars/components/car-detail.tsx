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
        <div className="flex flex-row my-8">
            <Image
                src={car.imgSrc}
                alt={car.name}
                width={700}
                height={500}
            />

            <div>
                {car.name}

                <div className="flex flex-col gap-4 items-start">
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

                <div className="flex justify-between">
                    <div>
                        <div>
                            Rental fee per hour {car.perHourRentRate} Baht
                        </div>
                        <div>
                            Rental fee per day {car.perDayRentRate} Baht
                        </div>
                        <div>
                            Rent duration {calDayAndHour(pickupDate, returnDate).days} day {calDayAndHour(pickupDate, returnDate).hours} hour
                        </div>
                    </div>
                    <div>
                        <div>Current Rental fee</div>
                        <div className="flex text-4xl items-center">
                            {calPrice(
                                car,
                                calDayAndHour(pickupDate, returnDate).days,
                                calDayAndHour(pickupDate, returnDate).hours)} Baht
                        </div>
                    </div>
                </div>
                <Button onClick={() => setOpenDialog(true)}>Rent</Button>
                <ConfirmDialog 
                    title="Do you want to confirm?"
                    onConfirm={() => handleConfirm()}
                    open={openDialog} 
                    onOpenChange={setOpenDialog}
                    actionLabel="Confirm"
                    onSubClick={() => setOpenDialog(false)} 
                    subActionLabel="Cancel"></ConfirmDialog>
                <ConfirmDialog 
                    title="You have to login" 
                    onConfirm={() => redirect('/login')} 
                    description="กรุณา login ก่อน" 
                    open={openLoginDialog} 
                    onOpenChange={setOpenLoginDialog} 
                    actionLabel="Login" 
                    onSubClick={() => redirect('/register')} 
                    subActionLabel="Register"></ConfirmDialog>
                <ConfirmDialog 
                    title="Rent Success!" 
                    onConfirm={() => redirect('/my-car')} 
                    open={openSuccessDialog} 
                    onOpenChange={setOpenSuccessDialog} 
                    actionLabel="Go to my rented car" 
                    onSubClick={() => setOpenSuccessDialog(false)} 
                    subActionLabel="Stay in this page"></ConfirmDialog>
                <div className="text-red-500">*Rentals exceeding 8 hours will be charged as a full day.</div>
                <div className="text-red-500">*Vehicles returned after 14.00 will be charged as an additional rental day.</div>
            </div>
        </div>
    )
}