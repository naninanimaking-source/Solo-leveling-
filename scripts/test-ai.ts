import { askAI } from "../lib/ai";

async function testAI() {
  console.log("Testing OpenRouter Integration...");
  try {
    const response = await askAI([
      { role: "system", content: "You are a helpful assistant." },
      { role: "user", content: "Hello, say 'System Operational'" }
    ]);
    console.log("AI Response:", response);
    if (response.includes("System Operational")) {
      console.log("✅ AI Integration Working");
    } else {
      console.log("⚠️ AI Response unexpected but API called successfully");
    }
  } catch (e) {
    console.error("❌ AI Integration Failed:", e);
  }
}

testAI();
