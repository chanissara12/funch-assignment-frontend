export type User = {
    id: number
    email: string
    name: string
    role: string
    usersRole: UsersRole
}

export type UsersRole = {
    id: string
    name: string
}

export type ChangeRoleRequest = {
    id: number
    role: string | null
}