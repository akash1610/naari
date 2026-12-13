import Link from "next/link";
import Stripe from "stripe";
import { ClearCart } from "@/components/ClearCart";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Order confirmed — Naari",
};

type SearchParams = {
  order?: string;
  demo?: string;
  session_id?: string;
};

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const orderId = params.order ?? "—";
  const isDemo = params.demo === "1";
  let paid = false;

  if (params.session_id && process.env.STRIPE_SECRET_KEY) {
    try {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      const session = await stripe.checkout.sessions.retrieve(params.session_id);
      paid = session.payment_status === "paid";
    } catch {
      paid = false;
    }
  }

  return (
    <div className="container">
      <ClearCart />
      <div className="success-wrap">
        <div className="success-mark" aria-hidden="true">
          ✓
        </div>
        <span className="eyebrow">Order confirmed</span>
        <h1 className="serif" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
          Thank you for your order.
        </h1>
        <p className="muted" style={{ maxWidth: "48ch" }}>
          We sent a confirmation to your email. Your piece is packed by hand in
          Jaipur and ships within three working days.
        </p>

        <span className="order-pill">Order {orderId}</span>

        {isDemo && (
          <p className="demo-note">
            <strong>Demo mode.</strong> No money was taken. This store runs in
            test mode until the Stripe secret key is added to the project.
          </p>
        )}

        {!isDemo && !paid && (
          <p className="demo-note">
            We could not confirm the payment status yet. It can take a minute.
            Please check your email for the Stripe receipt.
          </p>
        )}

        <Link href="/shop" className="btn" style={{ marginTop: "0.6rem" }}>
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
