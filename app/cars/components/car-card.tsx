import { Car } from "@/app/models/cars.model";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

export default function CarCard({ car }: { car: Car }) {
    return (
        <div>
            <Card className="w-full max-w-sm">
                <CardHeader className="flex justify-center p-8">
                    <div className="h-36">
                        <Image
                            src={car.imgSrc}
                            alt=""
                            width="300"
                            height="200"
                            className="w-full h-full object-contain"
                        />
                    </div>
                </CardHeader>
                <CardContent>
                    <CardTitle>
                        {car.name}
                    </CardTitle>
                </CardContent>
                <CardFooter className="flex justify-between">
                    <CardTitle>
                        Start {car.perHourRentRate} per hour
                    </CardTitle>
                    <Button type="submit">
                        <Link href={`/cars/${car.id}`}>
                            Detail
                        </Link>
                    </Button>
                </CardFooter>
            </Card>
        </div>
    )
}