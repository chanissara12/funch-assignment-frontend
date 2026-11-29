'use server'

import { redirect } from "next/navigation"
import { ChangeRoleRequest, User, UsersRole } from "../models/users.model";
import { apiFetch } from "./shared.service";

export async function register(prevState: any, formData: FormData) {
    const email = formData.get('email')
    const password = formData.get('password')

    const response = await apiFetch('users/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
    });

    if (response.ok) {
        redirect('/cars')
    }

    return {
        error: "เกิดข้อผิดพลาดกับเซิฟเวอร์ โปรดลองใหม่อีกครั้ง"
    }
}

export async function getProfile(): Promise<User | null> {
    const response = await apiFetch('users/profile')
    if (!response.ok) {
        return null
    }
    return response.json()
}

export async function getUsers(): Promise<User[]> {
  const response = await apiFetch('users')

  if (!response.ok) {
    throw new Error('Cannot fetch users')
  }
  return response.json()
}

export async function getUsersRole(): Promise<UsersRole[]> {
  const response = await apiFetch('users/role')

  if (!response.ok) {
    throw new Error('Cannot fetch users')
  }
  return response.json()
}

export async function changeUserRole(changeRoleRequest: ChangeRoleRequest) {
  const response = await apiFetch('users/role', {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(changeRoleRequest),
    })

  if (!response.ok) {
    throw new Error('Cannot change users role')
  }
  return response.json()
}

export async function deleteUser(id: number) {
  const response = await apiFetch('users/' + id, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json'
        }
    })

  if (!response.ok) {
    throw new Error('Cannot delete user')
  }
  return response.json()
}