"use client"

import { getBrandCount, getCarCount, getCountryCount } from "@/app/services/rent.service"
import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart"
import { useEffect, useState } from "react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

type CountData = {
    name: string
    count: number
}

export default function DashBoard() {
    const [brandData, setBrandData] = useState<CountData[]>([])
    const [countryData, setCountryData] = useState<CountData[]>([])

    async function initBrandData() {
        const result = await getBrandCount()
        setBrandData(result)
    }

    async function initCountryData() {
        const result = await getCountryCount()
        setCountryData(result)
    }

    const chartConfig = {
        count: {
            label: "Count",
            color: "#2563eb",
        },
    } satisfies ChartConfig

    // ย่อชื่อ Country
    function formatCountryName(value: string) {
        if (value === "United States of America") return "USA"

        return value
    }

    useEffect(() => {
        initBrandData()
        initCountryData()
    }, [])

    return (
        <div className="mx-16 mt-20 grid grid-cols-1 gap-16 lg:grid-cols-2">
            {/* Brand */}
            <div className="min-w-0 flex flex-col">
                <h2 className="mb-8 text-center text-3xl font-medium">
                    Rentals by Brand
                </h2>

                <ChartContainer
                    config={chartConfig}
                    className="min-h-75 w-full"
                >
                    <BarChart accessibilityLayer data={brandData}>
                        <CartesianGrid vertical={false} />

                        <XAxis
                            dataKey="name"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                            tick={{ fontSize: 12 }}
                        />

                        <ChartTooltip
                            content={<ChartTooltipContent />}
                        />

                        <Bar
                            dataKey="count"
                            fill="#2563eb"
                            radius={4}
                            barSize={30}
                        />
                    </BarChart>
                </ChartContainer>
            </div>
            {/* Country */}
            <div className="min-w-0 flex flex-col">
                <h2 className="mb-8 text-center text-3xl font-medium">
                    Rentals by Country
                </h2>

                <ChartContainer
                    config={chartConfig}
                    className="min-h-50 w-full"
                >
                    <BarChart accessibilityLayer data={countryData}>
                        <CartesianGrid vertical={false} />

                        <XAxis
                            dataKey="name"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                            tick={{ fontSize: 12 }}
                            tickFormatter={formatCountryName}
                        />

                        <ChartTooltip
                            content={<ChartTooltipContent />}
                        />

                        <Bar
                            dataKey="count"
                            fill="#16a34a"
                            radius={4}
                            barSize={30}
                        />
                    </BarChart>
                </ChartContainer>
            </div>
        </div>
    )
}