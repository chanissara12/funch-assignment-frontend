import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function proxy(request: NextRequest) {

    const token = request.cookies.get("access_token")?.value;

    if (!token) {
        return NextResponse.redirect(
            new URL("/unauthorized", request.url)
        );
    }

    try {
        const secret = new TextEncoder().encode(
            process.env.JWT_SECRET
        );

        const { payload } = await jwtVerify(token, secret, {
            algorithms: ["HS256"],
        });

        if (payload.role !== "admin") {
            return NextResponse.redirect(
                new URL("/unauthorized", request.url)
            );
        }

        return NextResponse.next();
    } catch {
        return NextResponse.redirect(
            new URL("/unauthorized", request.url)
        );
    }
}

export const config = {
    matcher: ["/admin/:path*"],
}