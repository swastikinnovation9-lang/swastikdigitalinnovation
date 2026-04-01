import { useState, useCallback } from 'react'
import { useProductAssistantStore } from '@/store/product-assistant'
import type { Product } from '@/data/products'

export function useProductChat() {
  const {
    messages,
    addMessage,
    appendStreamingText,
    commitStreamingText,
    setStreamingText,
  } = useProductAssistantStore()
  const [isLoading, setIsLoading] = useState(false)

  const sendMessage = useCallback(
    async (content: string) => {
      addMessage({ role: 'user', content })
      setIsLoading(true)
      setStreamingText('')

      // Build message list for API (text-only messages)
      const apiMessages = [
        ...messages
          .filter(
            (m): m is { role: 'user' | 'assistant'; content: string } =>
              m.role === 'user' || m.role === 'assistant',
          )
          .map((m) => ({ role: m.role, content: m.content })),
        { role: 'user' as const, content },
      ]

      try {
        const response = await fetch('/api/product-chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: apiMessages }),
        })

        if (!response.ok || !response.body) {
          throw new Error('Request failed')
        }

        const reader = response.body.getReader()
        const decoder = new TextDecoder()
        let buffer = ''

        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          buffer += decoder.decode(value, { stream: true })
          const lines = buffer.split('\n')
          buffer = lines.pop() ?? ''

          for (const line of lines) {
            if (!line.startsWith('data: ')) continue
            const jsonStr = line.slice(6).trim()
            if (!jsonStr) continue

            let event: {
              type: string
              text?: string
              product?: Product
              message?: string
            }
            try {
              event = JSON.parse(jsonStr)
            } catch {
              continue
            }

            if (event.type === 'text' && event.text) {
              appendStreamingText(event.text)
            } else if (event.type === 'recommendation' && event.product) {
              addMessage({ role: 'recommendation', product: event.product })
            } else if (event.type === 'done') {
              commitStreamingText()
            } else if (event.type === 'error') {
              addMessage({
                role: 'assistant',
                content: event.message ?? 'An error occurred.',
              })
              setStreamingText('')
            }
          }
        }

        // Commit any remaining streaming text
        commitStreamingText()
      } catch {
        addMessage({
          role: 'assistant',
          content: 'Sorry, something went wrong. Please try again.',
        })
        setStreamingText('')
      } finally {
        setIsLoading(false)
      }
    },
    [
      messages,
      addMessage,
      appendStreamingText,
      commitStreamingText,
      setStreamingText,
    ],
  )

  return { sendMessage, isLoading }
}
