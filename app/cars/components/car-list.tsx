"use client"

import { useEffect, useState } from "react"
import CarCard from "./car-card"
import { Car } from "@/app/models/cars.model"
import { getCars } from "@/app/services/cars.service"

type CarListProps = {
  brandId: string | null
  countryId: string | null
}

export function CarList({ brandId, countryId }: CarListProps) {
  const [cars, setCars] = useState<Car[]>([])

  async function fetchCars() {
    try {
      const result = await getCars({ brandId, countryId })
      setCars(result)
    } catch (error) {
      console.error("Failed to load cars:", error)
    }
  }

  useEffect(() => {
    fetchCars()
  }, [brandId, countryId])

  return (
    <div className="grid grid-cols-3 gap-4">
      {cars.map((car: Car) => (
        <div key={car.id}>
          <CarCard car={car} />
        </div>
      ))}
    </div>
  )
}