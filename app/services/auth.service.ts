'use server'

import { cookies } from "next/headers";
import { redirect } from "next/navigation"
import { apiFetch } from "./shared.service";

export async function login(prevState: any, formData: FormData) {
    const email = formData.get('email')
    const password = formData.get('password')

    const response = await apiFetch('auth/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),

        credentials: 'include',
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

export async function logout() {
    const response = await apiFetch('auth/logout', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
    });

    if (!response.ok) {
        return {
            error: "logout ไม่สำเร็จ กรุณาลองใหม่อีกครั้ง"
        }
    }

    const cookieStore = await cookies()
    cookieStore.delete('access_token')
}
