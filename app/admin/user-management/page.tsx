"use client"

import ConfirmDialog from "@/app/components/confirm-dialog"
import Dropdown from "@/app/components/dropdown"
import { SuccessDialog } from "@/app/components/success-dialog"
import { DropdownValue } from "@/app/models/shared.model"
import { User } from "@/app/models/users.model"
import { changeUserRole, deleteUser, getUsers, getUsersRole } from "@/app/services/users.service"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { MoreHorizontalIcon } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function UserManagementPage() {
  const [users, setUsers] = useState<User[]>([])
  const [usersRole, setUsersRole] = useState<DropdownValue[]>([])
  const [selectedRole, setSelectedRole] = useState<Record<number, string | null>>({})
  const [currentRole, setCurrentRole] = useState<{ id: number, role: string | null }>({ id: 0, role: null })
  const [dialogOpen, setDialogOpen] = useState<boolean>(false)
  const [successDialogOpen, setSuccessDialogOpen] = useState<boolean>(false)
  const [currentId, setCurrentId] = useState<number>(0)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState<boolean>(false)
  const [deleteSuccessDialogOpen, setDeleteSuccessDialogOpen] = useState<boolean>(false)

  async function initUsers() {
    try {
      const result = await getUsers()
      setUsers(result)
      const initialRole: Record<number, string | null> = {}

      result.forEach((userRole) => {
        initialRole[userRole.id] = String(userRole.role)
      })

      setSelectedRole(initialRole)
    } catch (error) {
      console.error("Failed to load users:", error)
    }
  }

  async function initUsersRole() {
    try {
      const result = await getUsersRole()
      const RoleData = result.map((role) => ({ value: role.id, label: role.name }))
      setUsersRole(RoleData)
    } catch (error) {
      console.error("Failed to load users:", error)
    }
  }

  async function handleRoleChange(id: number, role: string | null) {
    setCurrentRole({ id, role })
    setDialogOpen(true)
  }

  async function changeRole() {
    try {
      const response = await changeUserRole(currentRole)

      setSelectedRole((prev) => ({
        ...prev, [currentRole.id]: currentRole.role
      }))
      setDialogOpen(false)
      setSuccessDialogOpen(true)
    } catch (error) {
      console.error("Failed to change Role:", error)
    }
  }

  async function handleUserDelete(id: number) {
    setCurrentId(id)
    setDeleteDialogOpen(true)
  }

  async function deleteSelectedUser() {
    try {
      const response = await deleteUser(currentId)

      initUsers()
      setDeleteDialogOpen(false)
      setDeleteSuccessDialogOpen(true)
    } catch (error) {
      console.error("Failed to change Role:", error)
    }
  }

  useEffect(() => {
    initUsers()
    initUsersRole()
  }, [])

  return (
    <div className="m-16">
      <div className="flex justify-between items-center">
        <div className="text-4xl mb-8">User Management</div>
        <Link href="/admin/car-management/form">
        </Link>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead className="w-[150px]">Role</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell className="font-medium">{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>
                <Dropdown
                  labelHidden={true}
                  data={usersRole}
                  selectedValue={selectedRole[user.id] || null}
                  onChange={(value) => handleRoleChange(user.id, value)}
                  placeholder="Select Role" />
              </TableCell>
              <TableCell className="text-right">
                <Button onClick={() => handleUserDelete(user.id)} variant="destructive">Delete</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {/* role change dialog */}
      <ConfirmDialog
        title="Are you confirm to change rent role?"
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onConfirm={() => changeRole()}
        actionLabel="Confirm" />
      <SuccessDialog
        title="Change role success"
        open={successDialogOpen}
        onOpenChange={setSuccessDialogOpen} />

      {/* Delete Dialog */}
      <ConfirmDialog
        title="Are you confirm to delete this user?"
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={() => deleteSelectedUser()}
        actionLabel="Confirm" />
      <SuccessDialog
        title="Delete user success"
        open={deleteSuccessDialogOpen}
        onOpenChange={setDeleteSuccessDialogOpen} />
    </div>
  )
}