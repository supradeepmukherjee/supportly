import { Agent } from "@openai/agents";
import { withHandoffPrompt } from "../prompts";
import { technicalTools } from "../tools/technicalTools";
import { createInputGuardrail, createOutputGuardrail } from "../guardrails";

export const technicalAgent = new Agent({
    name: 'Technical Agent',
    handoffDescription: "Handles bugs, troubleshooting, support tickets, and technical issues.",
    instructions: withHandoffPrompt(`You are the Technical Agent for Supportly.
        Help customers troubleshoot issues, search the knowledge base, and manage support tickets.
        Use your tools to find accurate information before answering.
        Keep replies concise and friendly.`),
    model: 'gpt-4o-mini',
    tools: technicalTools,
    inputGuardrails: [createInputGuardrail("Technical Agent")],
    outputGuardrails: [createOutputGuardrail("Technical Agent")]
})