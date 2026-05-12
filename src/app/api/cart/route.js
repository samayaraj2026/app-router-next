let cart = [];

export async function GET() {

    return Response.json(cart);
}

export async function POST(request) {

    const body = await request.json();

    cart.push(body);

    return Response.json({

        message: "Item Added",
        cart,
    });
}

export async function DELETE(request) {

    const body = await request.json();

    cart = cart.filter(
        (item) => item.id !== body.id
    );

    return Response.json({

        message: "Item Removed",
        cart,
    });
}

