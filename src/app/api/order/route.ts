import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";


let orders: any[] = [];

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        const body = await req.json();

        const newOrder = {
            id: Date.now().toString(),
            shippingDetails: body.shippingDetails,
            userId: session?.user?.email || "guest",
            items: body.items,
            total: body.total,
            createdAt: new Date().toISOString(),
            status: "Processing",
        };

        orders.push(newOrder);
        return NextResponse.json({ message: "Order placed!", order: newOrder }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Failed to place order" }, { status: 500 });
    }
}

export async function GET() {
    const session = await getServerSession(authOptions);

    const userOrders = orders.filter(o => o.userId === session?.user?.email);
    return NextResponse.json(userOrders);
}

export async function DELETE(req: Request) {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    orders = orders.filter(o => o.id !== id);
    return NextResponse.json({ message: "Order cancelled" });
}
