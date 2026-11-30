"use client"

import ConfirmDialog from "@/app/components/confirm-dialog"
import { SuccessDialog } from "@/app/components/success-dialog"
import { Car } from "@/app/models/cars.model"
import { deleteCar, getCars } from "@/app/services/cars.service"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { MoreHorizontalIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"

export default function CarManagementPage() {
  const [cars, setCars] = useState<Car[]>([])
  const [currentId, setCurrentId] = useState<number>(0)
  const [successDialogOpen, setSuccessDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState<boolean>(false)
  const [deleteSuccessDialogOpen, setDeleteSuccessDialogOpen] = useState<boolean>(false)

  const searchParams = useSearchParams()
  const router = useRouter()

  async function initCars() {
    try {
      const result = await getCars()
      setCars(result)
    } catch (error) {
      console.error("Failed to load cars:", error)
    }
  }

  async function handleCarDelete(id: number) {
    setCurrentId(id)
    setDeleteDialogOpen(true)
  }

  async function deleteSelectedCar() {
    try {
      const response = await deleteCar(currentId)

      initCars()
      setDeleteDialogOpen(false)
      setDeleteSuccessDialogOpen(true)
    } catch (error) {
      console.error("Failed to change Role:", error)
    }
  }

  useEffect(() => {
    if (sessionStorage.getItem("carSaveSuccess") === "true") {
      setSuccessDialogOpen(true)
      sessionStorage.removeItem("carSaveSuccess")
    }
    initCars()
  }, [])

  return (
    <div className="m-16">
      <div className="flex justify-between items-center">
        <div className="text-4xl mb-8">Car Management</div>
        <Link href="/admin/car-management/form">
          <Button>
            Create
          </Button>
        </Link>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[200px]"></TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Brand</TableHead>
            <TableHead>Country</TableHead>
            <TableHead>Rental fee per hour</TableHead>
            <TableHead>Rental fee per day</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {cars.map((car) => (
            <TableRow key={car.id}>
              <TableCell className="font-medium">
                <Image
                  src={car.imgSrc}
                  alt=""
                  width="300"
                  height="200"
                />
              </TableCell>
              <TableCell className="font-medium">{car.name}</TableCell>
              <TableCell>{car.brands.name}</TableCell>
              <TableCell>{car.countries.name}</TableCell>
              <TableCell>{car.perHourRentRate}</TableCell>
              <TableCell>{car.perDayRentRate}</TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="size-8">
                    <MoreHorizontalIcon /><span className="sr-only">Open menu</span></Button>} />
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      render={<Link href={`/admin/car-management/form?id=${car.id}`} />}>
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => handleCarDelete(car.id ?? 0)} variant="destructive">
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {/* delete dialog */}
      <ConfirmDialog
        title="Are you confirm to delete car?"
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={() => deleteSelectedCar()}
        actionLabel="Confirm" />
      <SuccessDialog
        title="Delete car success"
        open={deleteSuccessDialogOpen}
        onOpenChange={setDeleteSuccessDialogOpen} />
      <SuccessDialog
        title="Save car success"
        open={successDialogOpen}
        onOpenChange={setSuccessDialogOpen} />
    </div>
  )
}