"use client"

import { Suspense, useEffect, useState } from "react";
import DateTimePicker from "../components/time-picker"
import Loading from "../loading";
import { CarList } from "./components/car-list";
import Dropdown from "../components/dropdown";
import { Brands, Countries } from "../models/cars.model";
import { getBrands, getCountries } from "../services/cars.service";
import { DropdownValue } from "../models/shared.model";

export default function Cars() {
  const [brands, setBrands] = useState<DropdownValue[]>([])
  const [countries, setCountries] = useState<DropdownValue[]>([])
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null)
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null)

  async function initBrands() {
    try {
      const result = await getBrands()
      const brandsData = result.map((brand) => ({ value: brand.id, label: brand.name }))
      setBrands(brandsData)
    } catch (error) {
      console.error("Failed to load brands:", error)
    }
  }

  async function initCountries() {
    try {
      const result = await getCountries()
      const countriesData = result.map((country) => ({ value: country.id, label: country.name }))
      setCountries(countriesData)
    } catch (error) {
      console.error("Failed to load countries:", error)
    }
  }

  useEffect(() => {
    initBrands()
    initCountries()
  }, [])

  return (
    <div className="flex flex-col mx-16 my-16 gap-8">
      <div className="font-bold text-6xl text-center">Car Rental Service</div>
      <div className="grid grid-cols-4 gap-8">
        <div className="col-start-2">
          <Dropdown
            data={brands}
            selectedValue={selectedBrand}
            onChange={setSelectedBrand}
            label="Brand"
            placeholder="Select Brand"
            canNull={true} />
        </div>
        <Dropdown
          data={countries}
          selectedValue={selectedCountry}
          onChange={setSelectedCountry}
          label="Country"
          placeholder="Select Country"
          canNull={true} />
      </div>
      <Suspense fallback={<Loading />}>
        <CarList brandId={selectedBrand} countryId={selectedCountry} />
      </Suspense>
    </div>
  );
}
