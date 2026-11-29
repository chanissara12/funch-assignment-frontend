'use client'

import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { useActionState } from "react"
import { AlertError } from "@/app/components/alert-error"
import { register } from "@/app/services/users.service"
import Link from "next/link"

export default function Register() {
    const [state, formAction, pending] = useActionState(register, null)

    return (
        <div className="flex h-screen justify-center items-center">
            <Card className="w-full max-w-lg py-16 px-10">
                <CardHeader>
                    <CardTitle className="text-5xl text-center font-bold">Register</CardTitle>
                </CardHeader>
                <CardContent>
                    <form action={formAction}>
                        <div className="flex flex-col gap-6">
                            <div className="grid gap-4">
                                <Label className="ml-2" htmlFor="email">Name</Label>
                                <Input name="name" type="text" placeholder="Enter name..." required />
                            </div>
                            <div className="grid gap-4">
                                <Label className="ml-2" htmlFor="email">Email</Label>
                                <Input name="email" type="email" placeholder="Enter email..." required />
                            </div>
                            <div className="grid gap-4">
                                <div className="flex items-center">
                                    <Label className="ml-2" htmlFor="password">Password</Label>
                                </div>
                                <Input name="password" type="password" placeholder="Enter password..." required />
                            </div>
                            <div>
                                {state?.error && (
                                    <AlertError
                                        title="ล็อกอินล้มเหลว"
                                        description={state.error}
                                    />
                                )}
                            </div>
                            <div className="grid gap-2">
                                <Button type="submit" className="w-full">
                                    Register
                                </Button>
                                <Link href="/login">
                                    <Button variant="outline" className="w-full">
                                        Go to login
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </form>
                </CardContent>
                <CardFooter className="flex-col gap-2">

                </CardFooter>
            </Card>
        </div>
    )
}