"use server"

import { RentRequest } from "../models/rent.model";
import { apiFetch } from "./shared.service";

export async function rent(rentRequest: RentRequest) {
    const response = await apiFetch('rent', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(rentRequest),
    })
    
    const result = await response.text()

    if (!response.ok) {
        throw new Error(`Rent failed: ${response.status} - ${result}`)
    }

    return true
}

export async function rentApprove(id: number) {
    const response = await apiFetch('rent/approve' + id, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
    })

    if (!response.ok) {
        throw new Error('Cannot approve rent request')
    }

    return response
}

export async function rentReject(id: number) {
    const response = await apiFetch('rent/reject' + id, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
    })

    if (!response.ok) {
        throw new Error('Cannot reject rent request')
    }

    return response
}