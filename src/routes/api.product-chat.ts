import { createFileRoute } from '@tanstack/react-router'
import Anthropic from '@anthropic-ai/sdk'
import {
  aiTools,
  executeGetProducts,
  executeRecommendProduct,
} from '@/lib/product-tools'

const anthropic = new Anthropic()

const SYSTEM_PROMPT = `You are a knowledgeable product advisor for TechSuite, a B2B enterprise software company. Your goal is to help customers understand our products and find the right solution for their business needs.

Always be friendly, concise, and professional. When a customer asks about products or needs a recommendation:
1. Use the getProducts tool to retrieve the current catalog
2. Analyze their needs based on the conversation
3. Use the recommendProduct tool to display the most suitable product

Never recommend a product without first calling getProducts to ensure accuracy. Only recommend one product at a time — the best fit for the customer's specific needs.`

export const Route = createFileRoute('/api/product-chat')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: { messages: Array<{ role: string; content: string }> }
        try {
          body = await request.json()
        } catch {
          return Response.json({ error: 'Invalid JSON body' }, { status: 400 })
        }

        const { messages } = body

        const encoder = new TextEncoder()

        const stream = new ReadableStream({
          async start(controller) {
            try {
              // Convert frontend messages to Anthropic format
              let currentMessages: Anthropic.MessageParam[] = messages
                .filter((m) => m.role === 'user' || m.role === 'assistant')
                .map((m) => ({
                  role: m.role as 'user' | 'assistant',
                  content: m.content,
                }))

              // Agentic loop
              while (true) {
                const apiStream = anthropic.messages.stream({
                  model: 'claude-haiku-4-5',
                  max_tokens: 1024,
                  system: SYSTEM_PROMPT,
                  tools: aiTools,
                  messages: currentMessages,
                })

                // Stream text deltas to client in real time
                for await (const event of apiStream) {
                  if (
                    event.type === 'content_block_delta' &&
                    event.delta.type === 'text_delta' &&
                    event.delta.text
                  ) {
                    const chunk = JSON.stringify({
                      type: 'text',
                      text: event.delta.text,
                    })
                    controller.enqueue(
                      encoder.encode(`data: ${chunk}\n\n`),
                    )
                  }
                }

                const finalMessage = await apiStream.finalMessage()

                if (finalMessage.stop_reason !== 'tool_use') break

                // Handle tool calls
                const toolUseBlocks = finalMessage.content.filter(
                  (b): b is Anthropic.ToolUseBlock => b.type === 'tool_use',
                )

                // Append assistant turn
                currentMessages = [
                  ...currentMessages,
                  { role: 'assistant', content: finalMessage.content },
                ]

                const toolResults: Anthropic.ToolResultBlockParam[] = []

                for (const tool of toolUseBlocks) {
                  let result: string

                  if (tool.name === 'getProducts') {
                    result = JSON.stringify(executeGetProducts())
                  } else if (tool.name === 'recommendProduct') {
                    const input = tool.input as {
                      productId: number
                      reason: string
                    }
                    const product = executeRecommendProduct(input.productId)
                    if (product) {
                      const recChunk = JSON.stringify({
                        type: 'recommendation',
                        product,
                      })
                      controller.enqueue(
                        encoder.encode(`data: ${recChunk}\n\n`),
                      )
                      result = JSON.stringify({
                        success: true,
                        productName: product.name,
                      })
                    } else {
                      result = JSON.stringify({ error: 'Product not found' })
                    }
                  } else {
                    result = JSON.stringify({ error: 'Unknown tool' })
                  }

                  toolResults.push({
                    type: 'tool_result',
                    tool_use_id: tool.id,
                    content: result,
                  })
                }

                currentMessages = [
                  ...currentMessages,
                  { role: 'user', content: toolResults },
                ]
              }

              controller.enqueue(
                encoder.encode(
                  `data: ${JSON.stringify({ type: 'done' })}\n\n`,
                ),
              )
            } catch (err) {
              console.error('Chat error:', err)
              const errChunk = JSON.stringify({
                type: 'error',
                message: 'Something went wrong. Please try again.',
              })
              controller.enqueue(encoder.encode(`data: ${errChunk}\n\n`))
            } finally {
              controller.close()
            }
          },
        })

        return new Response(stream, {
          headers: {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            Connection: 'keep-alive',
          },
        })
      },
    },
  },
})
