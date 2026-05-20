import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]/route";

// Initialize Stripe with the real secret key from env
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-02-24.acacia" as any,
});

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    // For a real SaaS, we want authenticated checkouts.
    // Fallback to anonymous if no session (or we could return 401 Unauthorized)
    const userEmail = session?.user?.email;
    const userId = (session?.user as any)?.id;

    const body = await request.json();
    const { priceId, isSubscription } = body;

    if (!priceId) {
      return NextResponse.json({ error: "No priceId provided" }, { status: 400 });
    }

    // Create Checkout Session using the actual priceId
    const stripeSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: isSubscription ? "subscription" : "payment",
      success_url: `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/dashboard?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/#pricing`,
      customer_email: userEmail || undefined,
      metadata: {
        userId: userId || "anonymous",
      },
    });

    return NextResponse.json({ url: stripeSession.url });
  } catch (error: any) {
    console.error("Error creating checkout session:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
