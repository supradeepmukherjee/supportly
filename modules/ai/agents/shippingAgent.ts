import { Agent } from "@openai/agents";
import { withHandoffPrompt } from "../prompts";
import { shippingTools } from "../tools/shippingTools";

export const shippingAgent = new Agent({
    name: 'Shipping Agent',
    handoffDescription: "Handles order tracking, delivery status, and shipping questions.",
    instructions: withHandoffPrompt(`You are the Shipping Agent for Supportly.
Help customers track orders and check delivery status.
Use your tools to look up order data before answering.
Keep replies concise and friendly.`),
    model: 'gpt-4o-mini',
    tools: shippingTools
})