'use server'

import { redirect } from "next/navigation"

export async function login(prevState: any, formData: FormData) {
    const email = formData.get('email')
    const password = formData.get('password')

    const response = await fetch('http://localhost:8000/auth/login', {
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
        error: "อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง"
    }
}
