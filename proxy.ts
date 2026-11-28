import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function proxy(request: NextRequest) {
    console.log("URL:", request.url);
    console.log("Path:", request.nextUrl.pathname);
    console.log("Cookies:", request.cookies.getAll());

    const token = request.cookies.get("access_token")?.value;
    console.log(token);

    if (!token) {
        return NextResponse.redirect(
            new URL("/unauthorized", request.url)
        );
    }

    try {
        const secret = new TextEncoder().encode(
            process.env.JWT_SECRET
        );
        console.log(secret);
        const { payload } = await jwtVerify(token, secret, {
            algorithms: ["HS256"],
        });
        console.log(payload);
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