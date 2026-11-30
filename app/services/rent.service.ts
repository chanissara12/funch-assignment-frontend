"use server"

import { ApprovalStatus, CarRentApproval, ChangeStatusRequest, RentRequest } from "../models/rent.model";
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

export async function getRentApproval(): Promise<CarRentApproval[]> {
    const response = await apiFetch('rent')
    
    if (!response.ok) {
        throw new Error('Cannot fetch rent approval')
    }

    return response.json()
}

export async function getUserRentApproval(id: number): Promise<CarRentApproval[]> {
    const response = await apiFetch('rent/' + id)
    
    if (!response.ok) {
        throw new Error('Cannot fetch rent approval')
    }

    return response.json()
}

export async function getApprovalStatus(): Promise<ApprovalStatus[]> {
    const response = await apiFetch('rent/status')
    
    if (!response.ok) {
        throw new Error('Cannot fetch approval status')
    }

    return response.json()
}

export async function getBrandCount() {
        const response = await apiFetch('rent/brand-count')
    
    if (!response.ok) {
        throw new Error('Cannot fetch brands count')
    }

    return response.json()
}

export async function getCountryCount() {
        const response = await apiFetch('rent/country-count')
    
    if (!response.ok) {
        throw new Error('Cannot fetch countries count')
    }

    return response.json()
}

export async function getCarCount() {
        const response = await apiFetch('rent/car-count')
    
    if (!response.ok) {
        throw new Error('Cannot fetch cars name count')
    }

    return response.json()
}

export async function changeApprovalStatus(changeStatusRequest: ChangeStatusRequest) {
    const response = await apiFetch('rent/status', {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(changeStatusRequest),
    })

    if (!response.ok) {
        throw new Error('Cannot change rent approval status')
    }

    return response.json()
}

export async function deleteRentRequest(id: number) {
    const response = await apiFetch('rent/' + id, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json'
        }
    })

    if (!response.ok) {
        throw new Error('Cannot delete rent approval')
    }

    return response.json()
}