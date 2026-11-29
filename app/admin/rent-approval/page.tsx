"use client"

import ConfirmDialog from "@/app/components/confirm-dialog"
import Dropdown from "@/app/components/dropdown"
import { SuccessDialog } from "@/app/components/success-dialog"
import { CarRentApproval } from "@/app/models/rent.model"
import { DropdownValue } from "@/app/models/shared.model"
import { changeApprovalStatus, deleteRentRequest, getApprovalStatus, getRentApproval } from "@/app/services/rent.service"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useEffect, useState } from "react"

export default function RentApprovalPage() {
  const [rentApprovals, setRentApprovals] = useState<CarRentApproval[]>([])
  const [approvalStatus, setApprovalStatus] = useState<DropdownValue[]>([])
  const [selectedStatus, setSelectedStatus] = useState<Record<number, string | null>>({})
  const [currentStatus, setCurrentStatus] = useState<{ id: number, status: string | null }>({ id: 0, status: null })
  const [dialogOpen, setDialogOpen] = useState<boolean>(false)
  const [successDialogOpen, setSuccessDialogOpen] = useState<boolean>(false)
  const [currentId, setCurrentId] = useState<number>(0)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState<boolean>(false)
  const [deleteSuccessDialogOpen, setDeleteSuccessDialogOpen] = useState<boolean>(false)

  async function initRentApproval() {
    try {
      const result = await getRentApproval()
      setRentApprovals(result)
      const initialStatus: Record<number, string | null> = {}

      result.forEach((rentApproval) => {
        initialStatus[rentApproval.id] = String(rentApproval.approvalStatusId)
      })

      setSelectedStatus(initialStatus)
    } catch (error) {
      console.error("Failed to load users:", error)
    }
  }

  async function initApprovalStatus() {
    try {
      const result = await getApprovalStatus()
      const statusData = result.map((status) => ({ value: status.id, label: status.name }))
      setApprovalStatus(statusData)
    } catch (error) {
      console.error("Failed to load users:", error)
    }
  }

  async function handleStatusChange(id: number, status: string | null) {
    setCurrentStatus({ id, status })
    setDialogOpen(true)
  }

  async function changeStatus() {
    try {
      const response = await changeApprovalStatus(currentStatus)

      setSelectedStatus((prev) => ({
        ...prev, [currentStatus.id]: currentStatus.status
      }))
      setDialogOpen(false)
      setSuccessDialogOpen(true)
    } catch (error) {
      console.error("Failed to change status:", error)
    }
  }

  async function handleRequestDelete(id: number) {
    setCurrentId(id)
    setDeleteDialogOpen(true)
  }

  async function deleteSelectedRequest() {
    try {
      const response = await deleteRentRequest(currentId)

      initRentApproval()
      setDeleteDialogOpen(false)
      setDeleteSuccessDialogOpen(true)
    } catch (error) {
      console.error("Failed to change Role:", error)
    }
  }

  useEffect(() => {
    initRentApproval()
    initApprovalStatus()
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
              <TableCell>
                <Dropdown
                  labelHidden={true}
                  data={approvalStatus}
                  selectedValue={selectedStatus[rentApproval.id] || null}
                  onChange={(value) => handleStatusChange(rentApproval.id, value)}
                  placeholder="Select Status" />
              </TableCell>
              <TableCell className="text-right">
                <Button onClick={() => handleRequestDelete(rentApproval.id)} variant="destructive">Delete</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {/* change status dialog */}
      <ConfirmDialog
        title="Are you confirm to change rent status?"
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onConfirm={() => changeStatus()}
        actionLabel="Confirm" />
      <SuccessDialog
        title="Change status success"
        open={successDialogOpen}
        onOpenChange={setSuccessDialogOpen} />

      {/* delete dialog */}
      <ConfirmDialog
        title="Are you confirm to delete rent request?"
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={() => deleteSelectedRequest()}
        actionLabel="Confirm" />
      <SuccessDialog
        title="Delete rent request success"
        open={deleteSuccessDialogOpen}
        onOpenChange={setDeleteSuccessDialogOpen} />
    </div>
  )
}