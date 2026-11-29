"use server"

import { cookies } from 'next/headers'

export async function apiFetch(endpoint: string, options: RequestInit = {}) {
    const cookieStore = await cookies()
    
    return fetch(`http://localhost:8000/${endpoint}`, {
        ...options,
        headers: {
            ...Object.fromEntries(new Headers(options.headers)),
            Cookie: cookieStore.toString(),
        },
    }) 
}