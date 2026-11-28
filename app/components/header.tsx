"use client"

import Link from "next/link";
import { useEffect, useState } from "react";
import { getProfile } from "../services/users.service";
import { User } from "../models/users.model";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { UserRound } from "lucide-react";
import { logout } from "../services/auth.service";
import { redirect, useRouter } from "next/navigation";

export default function Header() {
    const [profile, setProfile] = useState<User | null>()
    const isAdmin = profile?.role === "admin"
    const router = useRouter()

    async function initProfile() {
        const userProfile = await getProfile()

        setProfile(userProfile)
    }

    async function handleLogout() {
        await logout()
        setProfile(null)
        router.replace('/cars')
    }

    useEffect(() => {
        initProfile()
    }, [])

    return (
        <header className="w-full px-6">
            <nav className="flex w-full items-center justify-between">
                {/* ฝั่งซ้าย */}
                <div className="flex items-center gap-2">
                    <Link href="/cars" className="pr-4 text-3xl font-bold text-blue-800 hover:bg-accent rounded-md">
                        CarForRent
                    </Link>

                    <Link href="/cars" className="px-3 py-2 hover:bg-accent rounded-md">
                        Car List
                    </Link>

                    <Link hidden={!isAdmin} href="/admin/dashboard" className="px-3 py-2 hover:bg-accent rounded-md">
                        Dashboard
                    </Link>

                    <Link hidden={!isAdmin} href="/admin/user-management" className="px-3 py-2 hover:bg-accent rounded-md">
                        User Management
                    </Link>

                    <Link hidden={!isAdmin} href="/admin/car-management" className="px-3 py-2 hover:bg-accent rounded-md">
                        Car Management
                    </Link>

                    <Link hidden={!isAdmin} href="/admin/rent-approval" className="px-3 py-2 hover:bg-accent rounded-md">
                        Rent Approval
                    </Link>
                </div>

                {/* ฝั่งขวา */}
                <div>
                    {profile?.name ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger render={<Button variant="outline">
                                <UserRound />{profile.name}
                            </Button>} />
                            <DropdownMenuContent>
                                <DropdownMenuGroup>
                                    <DropdownMenuItem>Profile</DropdownMenuItem>
                                    <DropdownMenuItem>My rented car</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleLogout()}>Logout</DropdownMenuItem>
                                </DropdownMenuGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    ) : (
                        <Link href="/login" className="px-3 py-2 hover:bg-accent rounded-md">
                            Login
                        </Link>
                    )}
                </div>
            </nav>
        </header>
    )
}