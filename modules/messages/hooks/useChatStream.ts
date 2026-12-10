import { useState } from "react"
import { readTextStream } from "../lib/read-text-stream"

type SendMsgInput = {
    conversationId: string
    content: string
    onChunk?: () => void
}

export function useChatStream(onMessageChange: () => Promise<unknown>) {
    const [streamingContent, setStreamingContent] = useState('')
    const [isStreaming, setIsStreaming] = useState(false)
    async function sendMsg({ content, conversationId, onChunk }: SendMsgInput) {
        setIsStreaming(true)
        setStreamingContent('')
        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ conversationId, content })
            })
            if (!res.ok) {
                const errText = await res.text()
                throw new Error(errText || 'Failed to send message')
            }
            await onMessageChange();
            await readTextStream(res, text => {
                setStreamingContent(text)
                onChunk?.()
            })
            setStreamingContent('')
            await onMessageChange()
        } catch (err) {
            console.error('Error sending message:', err);
        } finally {
            setIsStreaming(false)
            setStreamingContent('')
        }
    }
    return {
        streamingContent,
        isStreaming,
        sendMsg
    }
}