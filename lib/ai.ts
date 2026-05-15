export const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

export async function askAI(messages: { role: string; content: string }[], model = "qwen/qwen3-coder:free") {
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model,
      messages
    })
  });

  const data = await response.json();
  if (data.error) {
    throw new Error(JSON.stringify(data.error) || "AI API Error");
  }
  return data.choices[0].message.content;
}
