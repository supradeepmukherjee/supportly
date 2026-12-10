import { Message, MESSAGE_ROLE } from "@/generated/prisma/client";
import { AgentInputItem, assistant, user } from "@openai/agents";

export function msgToInput(msgs: Message[]): AgentInputItem[] {
    return msgs.map(m => {
        if (m.role === MESSAGE_ROLE.USER) return user(m.content)
        return assistant(m.content)
    })
}