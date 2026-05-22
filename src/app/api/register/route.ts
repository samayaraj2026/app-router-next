import { NextResponse } from "next/server";
import { findUserByEmail, addUser } from "@/lib/users";


export async function POST(request: Request): Promise<NextResponse> {
  try {
    const body = await request.json() as {
      name?: string;
      email?: string;
      password?: string;
    };

    const { name, email, password } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "Name, email, and password are required" },
        { status: 400 }
      );
    }
   
    if (password.length < 4) {
      return NextResponse.json(
        { message: "Password must be at least 4 characters" },
        { status: 400 }
      );
    }

    const existingUser = findUserByEmail(email);
    if (existingUser) {
      return NextResponse.json(
        { message: "This email is already registered" },
        { status: 409 }
      );
    }

    const newUser = addUser(name, email, password);

    return NextResponse.json(
      { message: "Registration successful! You can now login.", userId: newUser.id },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
