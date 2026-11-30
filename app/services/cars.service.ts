"use server"

import { Brands, Car, CarFilter, Countries } from "../models/cars.model"
import { apiFetch } from "./shared.service"

export async function getCars(filter?: CarFilter) {
  const params = new URLSearchParams()

  if (filter?.brandId) {
    params.append("brandId", filter.brandId)
  }

  if (filter?.countryId) {
    params.append("countryId", filter.countryId)
  }

  const query = params.toString()

  const response = await apiFetch('cars?' + query)

  if (!response.ok) {
    throw new Error('Cannot fetch cars')
  }
  return response.json()
}

export async function getBrands(): Promise<Brands[]> {
  const response = await apiFetch('cars/brand')

  if (!response.ok) {
    throw new Error('Cannot fetch cars')
  }
  return response.json()
}

export async function getCountries(): Promise<Countries[]> {
  const response = await apiFetch('cars/country')

  if (!response.ok) {
    throw new Error('Cannot fetch cars')
  }
  return response.json()
}

export async function getCar(id: number): Promise<Car> {
  const response = await apiFetch('cars/' + id)
  return response.json()
}

export async function createCar(car: Car, img: File | null) {
  const formData = new FormData()

  formData.append("car", JSON.stringify(car))

  if (img) {
    formData.append("img", img)
  }

  const response = await apiFetch('cars', {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    throw new Error("Create car failed")
  }

  return response.json()
}

export async function updateCar(car: Car, img: File | null) {
  const formData = new FormData()

  formData.append("car", JSON.stringify(car))

  if (img) {
    formData.append("img", img)
  }

  const response = await apiFetch('cars', {
    method: 'PATCH',
    body: formData,
  })

  if (!response.ok) {
    throw new Error("Update car failed")
  }

  return response.json()
}

export async function deleteCar(id: number): Promise<Car> {
  const response = await apiFetch('cars/' + id, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
  })

  if (!response.ok) {
    throw new Error('Cannot delete car')
  }

  return response.json()
}