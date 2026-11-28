import { Suspense } from "react"
import CarDetailContent from "../components/car-detail"
import Loading from "../loading"

type CarDetailProps = {
    params: Promise<{ id: string }>
}

export default function CarDetailPage({ params }: CarDetailProps) {
    return (
        <Suspense fallback={<Loading />}>
            <CarDetailWrapper params={params} />
        </Suspense>
    )
}

async function CarDetailWrapper({ params }: CarDetailProps) {
    const { id } = await params

    return <CarDetailContent id={Number(id)} />
}