import { OpenAIClient } from "@anvia/openai";
import "dotenv/config";

const openAiClient = new OpenAIClient({
  apiKey: process.env.OPENAI_API_KEY,
});

export function getModel(model: string = "gpt-4o-mini") {
  return openAiClient.completionModel(model);
}
