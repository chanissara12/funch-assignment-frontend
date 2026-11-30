"use client"

import ConfirmDialog from "@/app/components/confirm-dialog"
import Dropdown from "@/app/components/dropdown"
import { SuccessDialog } from "@/app/components/success-dialog"
import { CarRentApproval } from "@/app/models/rent.model"
import { DropdownValue } from "@/app/models/shared.model"
import { changeApprovalStatus, deleteRentRequest, getApprovalStatus, getRentApproval, getUserRentApproval } from "@/app/services/rent.service"
import { getProfile } from "@/app/services/users.service"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useEffect, useState } from "react"

export default function RentApprovalPage() {
  const [rentApprovals, setRentApprovals] = useState<CarRentApproval[]>([])

  useEffect(() => {
    async function init() {
      try {
        const user = await getProfile()

        if (!user) return

        const result = await getUserRentApproval(user.id)
        setRentApprovals(result)
      } catch (error) {
        console.error("Failed to load users:", error)
      }
    }

    init()
  }, [])

  return (
    <div className="m-16">
      <div>
        <div className="text-4xl mb-8">Rent Approval</div>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Car Name</TableHead>
            <TableHead>Username</TableHead>
            <TableHead>Start Date</TableHead>
            <TableHead>End Date</TableHead>
            <TableHead>Day</TableHead>
            <TableHead>Hour</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Rent At</TableHead>
            <TableHead>Approve Status</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rentApprovals.map((rentApproval) => (
            <TableRow key={rentApproval.id}>
              <TableCell className="font-medium">{rentApproval.cars.name}</TableCell>
              <TableCell className="font-medium">{rentApproval.users.name}</TableCell>
              <TableCell>{new Date(rentApproval.startDate).toLocaleString("th-TH")}</TableCell>
              <TableCell>{new Date(rentApproval.endDate).toLocaleString("th-TH")}</TableCell>
              <TableCell>{rentApproval.day}</TableCell>
              <TableCell>{rentApproval.hour}</TableCell>
              <TableCell>{rentApproval.price}</TableCell>
              <TableCell>{new Date(rentApproval.rentAt).toLocaleString("th-TH")}</TableCell>
              <TableCell>{rentApproval.approvalStatus.name}</TableCell>
              <TableCell className="text-right">
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}