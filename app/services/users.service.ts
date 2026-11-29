'use server'

import { redirect } from "next/navigation"
import { ChangeRoleRequest, User, UsersRole } from "../models/users.model";
import { apiFetch } from "./shared.service";
import { cookies } from "next/headers";

export async function register(prevState: any, formData: FormData) {
  const name = formData.get('name')
  const email = formData.get('email')
  const password = formData.get('password')

  const response = await apiFetch('users/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, email, password }),
  });


  if (!response.ok) {
    return {
      error: "อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง"
    }
  }

  // รับ Set-Cookie ที่ส่งมาจาก NestJS
  const setCookieHeader = response.headers.get('set-cookie')

  // ดึง JWT จาก Cookie
  const token = setCookieHeader?.match(/access_token=([^;]+)/)?.[1]

  if (!token) {
    return {
      error: "Login สำเร็จ แต่ไม่พบ Access Token"
    }
  }

  // Set Cookie ลงใน Browser ผ่าน Next.js
  const cookieStore = await cookies()

  cookieStore.set('access_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60,
  })

  redirect('/cars')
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