import { NextRequest, NextResponse } from "next/server";
import { askAI } from "@/lib/ai";
import { getSession } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session || !session.user.isPro) {
    return NextResponse.json({ error: "Pro membership required" }, { status: 403 });
  }

  const { messages, agentType } = await request.json();

  let systemPrompt = "You are a helpful assistant.";
  if (agentType === "workout") {
    systemPrompt = "You are an elite Workout Agent. You have knowledge of 1000+ exercises. Provide succint responses with emojis. Max 10 lines.";
  } else if (agentType === "nutrition") {
    systemPrompt = "You are a Nutrition & Diet Agent. Help users with meal plans and calorie tracking. Max 10 lines.";
  }

  const fullMessages = [
    { role: "system", content: systemPrompt },
    ...messages
  ];

  const content = await askAI(fullMessages);
  return NextResponse.json({ content });
}
