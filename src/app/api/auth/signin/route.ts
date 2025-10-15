import { NextRequest, NextResponse } from "next/server";
import { directus } from "@/lib/directus";
import { login, refresh, readMe } from "@directus/sdk";
import { validateEmail } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Validation
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    if (!validateEmail(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Login using Directus SDK
    const authResult = await directus.request(login(email, password));

    // Get user information after successful login
    // First, we need to authenticate the client with the received token
    directus.setToken(authResult.access_token);
    const user = await directus.request(
      readMe({
        fields: ["id", "email", "first_name", "last_name", "status", "role"],
      })
    );

    // Directus token expiration seems to be unreliable, so we'll set our own
    // Default to 24 hours from now, or use Directus value if it's reasonable
    let expiresInMs = Date.now() + 24 * 60 * 60 * 1000; // 24 hours from now

    if (typeof authResult.expires === "number") {
      // Check if the expiration is in the future and reasonable (not more than 30 days)
      const directusExpires =
        authResult.expires > 1000000000000
          ? authResult.expires // Already in milliseconds
          : authResult.expires * 1000; // Convert seconds to milliseconds

      const now = Date.now();
      const maxExpiration = now + 30 * 24 * 60 * 60 * 1000; // 30 days from now

      if (directusExpires > now && directusExpires <= maxExpiration) {
        expiresInMs = directusExpires;
      }
    }

    console.log("Token expiration set to:", {
      expires: expiresInMs,
      expiresDate: new Date(expiresInMs).toISOString(),
      hoursFromNow: (expiresInMs - Date.now()) / (1000 * 60 * 60),
    });
    console.log("user", user.role);

    return NextResponse.json(
      {
        message: "Sign in successful",
        user: {
          id: user.id,
          email: user.email || email, // Use the email from the login request if not available from user data
          first_name: user.first_name || null,
          last_name: user.last_name || null,
          status: user.status || "active",
          role: user.role || null,
        },
        access_token: authResult.access_token,
        refresh_token: authResult.refresh_token,
        expires: expiresInMs,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Sign in error:", error);

    // Handle Directus authentication errors
    if (error?.errors?.[0]?.extensions?.code === "INVALID_CREDENTIALS") {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
