import { NextRequest, NextResponse } from "next/server";
import { askAI } from "@/lib/ai";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session || !session.user.isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { messages } = await request.json();

  // Get some stats to provide context to the Admin Agent
  const userCount = await prisma.user.count();
  const proCount = await prisma.user.count({ where: { isPro: true } });

  const systemPrompt = `
    You are the Sovereign Admin Agent. You have absolute control over the system.
    Current Stats: Total Users: ${userCount}, Pro Users: ${proCount}.
    You can analyze data, suggest new features, and manage virtual agents.
    Be concise and powerful. Use emojis.
  `;

  const fullMessages = [
    { role: "system", content: systemPrompt },
    ...messages
  ];

  const content = await askAI(fullMessages);
  return NextResponse.json({ content });
}
