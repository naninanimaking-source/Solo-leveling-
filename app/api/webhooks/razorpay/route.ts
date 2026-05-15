import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    const event = payload.event;

    if (event === "payment.captured") {
      const email = payload.payload.payment.entity.email;
      await prisma.user.update({
        where: { email },
        data: { isPro: true },
      });
      console.log(`User ${email} is now Pro`);
    } else if (event === "subscription.halted") {
      const email = payload.payload.payment.entity.email; // Razorpay usually includes email in payment payload
      await prisma.user.update({
        where: { email },
        data: { isPro: false },
      });
      console.log(`User ${email} Pro status removed`);
    }

    return NextResponse.json({ status: "ok" }, { status: 200 });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ error: "Webhook handled with error" }, { status: 200 }); // Always return 200 as requested
  }
}
