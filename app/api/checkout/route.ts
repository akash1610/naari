import { NextResponse } from "next/server";
import Stripe from "stripe";
import { FREE_SHIPPING_OVER, SHIPPING_FEE, getProduct } from "@/lib/products";

type IncomingItem = { slug: string; qty: number };

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const rawItems = (body as { items?: unknown })?.items;
  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    return NextResponse.json({ error: "Your bag is empty." }, { status: 400 });
  }

  // Prices always come from the server catalogue, never from the browser.
  const lineItems: { slug: string; name: string; image: string; price: number; qty: number }[] = [];

  for (const raw of rawItems as IncomingItem[]) {
    const product = getProduct(raw?.slug);
    const qty = Math.floor(Number(raw?.qty));
    if (!product || !Number.isFinite(qty) || qty < 1 || qty > 20) continue;
    lineItems.push({
      slug: product.slug,
      name: product.name,
      image: product.image,
      price: product.price,
      qty,
    });
  }

  if (lineItems.length === 0) {
    return NextResponse.json({ error: "No valid items in your bag." }, { status: 400 });
  }

  const subtotal = lineItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal >= FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE;
  const orderId = `NR-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  const origin =
    request.headers.get("origin") ??
    new URL(request.url).origin;

  const secretKey = process.env.STRIPE_SECRET_KEY;

  // Demo mode: no key yet, so confirm the order without charging a card.
  if (!secretKey) {
    return NextResponse.json({
      url: `/success?order=${orderId}&demo=1`,
      demo: true,
      total: subtotal + shipping,
    });
  }

  try {
    const stripe = new Stripe(secretKey);

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems.map((item) => ({
        quantity: item.qty,
        price_data: {
          currency: "inr",
          unit_amount: item.price * 100,
          product_data: {
            name: item.name,
            images: [new URL(item.image, origin).toString()],
          },
        },
      })),
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            fixed_amount: { amount: shipping * 100, currency: "inr" },
            display_name: shipping === 0 ? "Free shipping" : "Standard shipping",
          },
        },
      ],
      customer_creation: "if_required",
      billing_address_collection: "required",
      shipping_address_collection: { allowed_countries: ["IN"] },
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}&order=${orderId}`,
      cancel_url: `${origin}/cart`,
      metadata: { order_id: orderId, items: lineItems.map((i) => `${i.slug}x${i.qty}`).join(",") },
    });

    return NextResponse.json({ url: session.url, orderId });
  } catch (error) {
    console.error("Stripe checkout failed", error);
    const stripeError = error as { type?: string; message?: string };
    const badKey = stripeError?.type === "StripeAuthenticationError";
    return NextResponse.json(
      {
        error: badKey
          ? "The Stripe key on the server was rejected. Fix STRIPE_SECRET_KEY and deploy again."
          : "Payment could not be started. Please try again.",
        detail: stripeError?.message ?? null,
      },
      { status: badKey ? 500 : 502 },
    );
  }
}
