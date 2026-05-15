import { NextRequest, NextResponse } from "next/server";
import { login } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { email, username, isPro, isAdmin } = body;

  // Real database persistence: Upsert the user
  const user = await prisma.user.upsert({
    where: { email },
    update: {
      username: username,
      // Only update Pro/Admin if explicitly passed (like in our simulation login)
      ...(isPro !== undefined && { isPro }),
      ...(isAdmin !== undefined && { isAdmin }),
    },
    create: {
      email,
      username,
      isPro: isPro || false,
      isAdmin: isAdmin || false,
    },
  });

  // Save minimal user info in session
  await login({
    id: user.id,
    email: user.email,
    username: user.username,
    isPro: user.isPro,
    isAdmin: user.isAdmin
  });

  return NextResponse.json({ success: true, user });
}
