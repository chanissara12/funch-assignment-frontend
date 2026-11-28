import { CarRentApproval } from "./rent.model";

export type Car = {
    id?: number;
    name: string;
    perHourRentRate: number;
    perDayRentRate: number;
    imgSrc: string;
    countryId: string;
    brandId: string;
    countries: Countries;
    brands: Brands;
    createAt?: Date;
    updateAt?: Date;
    carRentApproval: CarRentApproval | null
}

export type Countries = {
    id: string;
    name: string
}

export type Brands = {
    id: string;
    name: string
}

export type CarFilter = {
    brandId: string | null
    countryId: string | null
}