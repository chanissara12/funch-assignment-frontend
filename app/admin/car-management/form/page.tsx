"use client"

import ConfirmDialog from "@/app/components/confirm-dialog"
import Dropdown from "@/app/components/dropdown"
import { SuccessDialog } from "@/app/components/success-dialog"
import { Car } from "@/app/models/cars.model"
import { DropdownValue } from "@/app/models/shared.model"
import { createCar, getBrands, getCar, getCountries, updateCar } from "@/app/services/cars.service"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image"
import { redirect, useRouter, useSearchParams } from "next/navigation"
import { useEffect, useRef, useState } from "react"

const initialCar: Car = {
    name: "",
    imgSrc: "https://img.freepik.com/premium-vector/default-image-icon-vector-missing-picture-page-website-design-mobile-app-no-photo-available_87543-11093.jpg?w=2000",
    perHourRentRate: 0,
    perDayRentRate: 0,
    countryId: "",
    brandId: "",
    countries: {
        id: "",
        name: ""
    },
    brands: {
        id: "",
        name: ""
    },
    carRentApproval: null
}

export default function CarFormPage() {
    const searchParams = useSearchParams()
    const id = searchParams.get("id")

    const isEdit = !!id

    const [car, setCar] = useState<Car>(initialCar)
    const [brands, setBrands] = useState<DropdownValue[]>([])
    const [countries, setCountries] = useState<DropdownValue[]>([])

    const fileInputRef = useRef<HTMLInputElement>(null)
    const [image, setImage] = useState<File | null>(null)
    const [preview, setPreview] = useState<string>(initialCar.imgSrc)

    const [confirmDialogOpen, setConfirmDialogOpen] = useState<boolean>(false)

    const router = useRouter()

    async function initBrands() {
        try {
            const result = await getBrands()
            const brandsData = result.map((brand) => ({ value: brand.id, label: brand.name }))
            setBrands(brandsData)
        } catch (error) {
            console.error("Failed to load brands:", error)
        }
    }

    async function initCountries() {
        try {
            const result = await getCountries()
            const countriesData = result.map((country) => ({ value: country.id, label: country.name }))
            setCountries(countriesData)
        } catch (error) {
            console.error("Failed to load countries:", error)
        }
    }

    async function initCar() {
        try {
            const result = await getCar(Number(id))
            setCar(result)
            setPreview(result.imgSrc)
        } catch (error) {
            console.error("Failed to load cars:", error)
        }
    }

    function handleUploadClick() {
        fileInputRef.current?.click()
    }

    function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0]

        if (!file) return

        setImage(file)
        setPreview(URL.createObjectURL(file))
    }

    async function handleSave() {
        try {
            if (isEdit) {
                await updateCar(car, image)
            } else {
                await createCar(car, image)
            }
            setConfirmDialogOpen(false)

            sessionStorage.setItem("carSaveSuccess", "true")
            router.replace('/admin/car-management')
        } catch (error) {
            throw error
        }
    }

    function resetForm() {
        setCar(initialCar)
        setImage(null)
        setPreview(initialCar.imgSrc)
    }

    useEffect(() => {
        resetForm()

        initBrands()
        initCountries()

        if (isEdit) {
            initCar()
        }
    }, [])

    return (
        <div className="m-16">
            <h1 className="text-4xl mx-16 my-8">
                {isEdit ? "Edit Car" : "Create Car"}
            </h1>
            <div className="flex flex-col items-center gap-4">
                <div className="relative w-full max-w-[500px] aspect-[5/3] overflow-hidden rounded-xl border bg-muted">
                    <Image
                        src={preview}
                        alt="Car preview"
                        fill
                        className="object-cover"
                        unoptimized={preview.startsWith("blob:")}
                    />
                </div>

                <input
                    hidden
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                />

                <div className="flex gap-3">
                    <Button type="button" onClick={handleUploadClick}>
                        {image ? "Change Image" : "Upload Image"}
                    </Button>
                </div>
            </div>
            <div className="flex flex-col gap-6 m-16">
                <div className="grid gap-4">
                    <Label className="ml-2" htmlFor="name">Name</Label>
                    <Input
                        name="name"
                        type="text"
                        value={car.name}
                        onChange={(e) =>
                            setCar({
                                ...car,
                                name: e.currentTarget.value
                            })
                        }
                        placeholder="Enter name..."
                        required />
                </div>
                <div className="grid gap-4">
                    <div className="flex items-center">
                        <Dropdown
                            data={brands}
                            selectedValue={car.brandId}
                            onChange={(value) =>
                                setCar({ ...car, brandId: value ?? "" })
                            }
                            label="Brand"
                            placeholder="select brand" ></Dropdown>
                    </div>
                </div>
                <div className="grid gap-4">
                    <div className="flex items-center">
                        <Dropdown
                            data={countries}
                            selectedValue={car.countryId}
                            onChange={(value) =>
                                setCar({ ...car, countryId: value ?? "" })
                            }
                            label="Country"
                            placeholder="select country" ></Dropdown>
                    </div>
                </div>
                <div className="grid gap-4">
                    <div className="flex items-center">
                        <Label className="ml-2" htmlFor="brand">Rental fee per hour</Label>
                    </div>
                    <div className="flex flex-row gap-4 items-center">
                        <Input
                            className="w-auto"
                            name="perHourRentRate"
                            type="number"
                            value={car.perHourRentRate}
                            onChange={(e) =>
                                setCar({
                                    ...car,
                                    perHourRentRate: Number(e.currentTarget.value)
                                })
                            }
                            placeholder="Enter rental fee per hour..."
                            required />
                        Baht per hour
                    </div>
                </div>
                <div className="grid gap-4">
                    <div className="flex items-center">
                        <Label className="ml-2" htmlFor="brand">Rental fee per day</Label>
                    </div>
                    <div className="flex flex-row gap-4 items-center">
                        <Input
                            className="w-auto"
                            name="perDayRentRate"
                            type="number"
                            value={car.perDayRentRate}
                            onChange={(e) =>
                                setCar({
                                    ...car,
                                    perDayRentRate: Number(e.currentTarget.value)
                                })
                            }
                            placeholder="Enter rental fee per day..."
                            required />
                        Baht per day
                    </div>
                    <div className="flex justify-end"><Button size="lg" onClick={() => setConfirmDialogOpen(true)}>Save</Button></div>
                </div>
            </div>
            {/* Confirm dialog */}
            <ConfirmDialog
                title="Are you confirm to save car?"
                open={confirmDialogOpen}
                onOpenChange={setConfirmDialogOpen}
                onConfirm={() => handleSave()}
                actionLabel="Confirm" />
        </div >
    )
}