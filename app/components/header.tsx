import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import { headers } from "next/headers";
import Link from "next/link";

export default async function Header() {
    const headerRequest = await headers()
    const user = JSON.parse(headerRequest.get('user') ?? '{}')

    return (
        <header className="w-full px-6">
            <nav className="flex w-full items-center justify-between">
                {/* ฝั่งซ้าย */}
                <div className="flex items-center gap-2">
                    <Link href="/cars" className="pr-4 text-3xl font-bold text-blue-800 hover:bg-accent rounded-md">
                        CarForRent
                    </Link>

                    <Link href="/cars" className="px-3 py-2 hover:bg-accent rounded-md">
                        รายการรถ
                    </Link>

                    <Link href="/dashboard" className="px-3 py-2 hover:bg-accent rounded-md">
                        แดชบอร์ด
                    </Link>

                    <Link href="/user-management" className="px-3 py-2 hover:bg-accent rounded-md">
                        จัดการผู้ใช้
                    </Link>

                    <Link href="/car-management" className="px-3 py-2 hover:bg-accent rounded-md">
                        จัดการรถ
                    </Link>

                    <Link href="/rent-approval" className="px-3 py-2 hover:bg-accent rounded-md">
                        อนุมัติการเช่า
                    </Link>
                </div>

                {/* ฝั่งขวา */}
                <div>
                    {user?.email ? (
                        <span className="px-3 py-2">
                            {user.email}
                        </span>
                    ) : (
                        <Link href="/login" className="px-3 py-2 hover:bg-accent rounded-md">
                            เข้าสู่ระบบ
                        </Link>
                    )}
                </div>
            </nav>
        </header>
    )
}