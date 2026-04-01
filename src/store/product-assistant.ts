import { create } from 'zustand'
import type { Product } from '@/data/products'

export type ChatMessage =
  | { role: 'user'; content: string }
  | { role: 'assistant'; content: string }
  | { role: 'recommendation'; product: Product }

interface ProductAssistantStore {
  isOpen: boolean
  messages: ChatMessage[]
  streamingText: string
  recommendedProduct: Product | null
  setIsOpen: (open: boolean) => void
  addMessage: (message: ChatMessage) => void
  setStreamingText: (text: string) => void
  appendStreamingText: (text: string) => void
  commitStreamingText: () => void
  setRecommendedProduct: (product: Product | null) => void
  clearMessages: () => void
}

export const useProductAssistantStore = create<ProductAssistantStore>(
  (set, get) => ({
    isOpen: false,
    messages: [],
    streamingText: '',
    recommendedProduct: null,
    setIsOpen: (open) => set({ isOpen: open }),
    addMessage: (message) =>
      set((state) => ({ messages: [...state.messages, message] })),
    setStreamingText: (text) => set({ streamingText: text }),
    appendStreamingText: (text) =>
      set((state) => ({ streamingText: state.streamingText + text })),
    commitStreamingText: () => {
      const { streamingText, messages } = get()
      if (streamingText.trim()) {
        set({
          messages: [
            ...messages,
            { role: 'assistant', content: streamingText },
          ],
          streamingText: '',
        })
      }
    },
    setRecommendedProduct: (product) => set({ recommendedProduct: product }),
    clearMessages: () =>
      set({ messages: [], streamingText: '', recommendedProduct: null }),
  }),
)
