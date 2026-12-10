import { MESSAGE_ROLE } from "@/generated/prisma/enums"
import prisma from "@/lib/db"
import { run } from "@openai/agents"
import { supportAgent } from "./agent"
import { msgToInput } from "./msgToInput"

async function saveUserMsg(conversationId: string, content: string) {
    await prisma.message.create({
        data: {
            conversationId,
            content,
            role: MESSAGE_ROLE.USER
        }
    })
}

async function saveAssistantMsg(conversationId: string, content: string) {
    await prisma.message.create({
        data: {
            conversationId,
            content,
            role: MESSAGE_ROLE.ASSISTANT
        }
    })
    await prisma.conversation.update({
        where: { id: conversationId },
        data: { updatedAt: new Date() }
    })
}

async function getConversationMsgs(conversationId: string) {
    return await prisma.message.findMany({
        where: { conversationId, },
        orderBy: { createdAt: "asc" }
    })
}

export async function runStreamingSupportChat(conversationId: string, userMsg: string) {
    await saveUserMsg(conversationId, userMsg)
    const msgs = await getConversationMsgs(conversationId)
    const agentStream = await run(supportAgent, msgToInput(msgs), { stream: true })
    const textStream = agentStream.toTextStream()
    let assistantReply = ''
    return new ReadableStream({
        async start(controller) {
            try {
                for await (const chunk of textStream) {
                    assistantReply += chunk
                    controller.enqueue(chunk)
                }
                await agentStream.completed
                await saveAssistantMsg(conversationId, assistantReply)
                controller.close()
            } catch (err) {
                controller.error(err)
            }
        },
    })
}