import type Anthropic from '@anthropic-ai/sdk'
import products from '@/data/products'

export const aiTools: Anthropic.Tool[] = [
  {
    name: 'getProducts',
    description:
      'Get all available products from the catalog. Use this to learn about products before making recommendations.',
    input_schema: {
      type: 'object' as const,
      properties: {},
      required: [],
    },
  },
  {
    name: 'recommendProduct',
    description:
      'Display a product recommendation card to the user. MUST use this tool whenever recommending a specific product.',
    input_schema: {
      type: 'object' as const,
      properties: {
        productId: {
          type: 'number',
          description: 'The ID of the product to recommend',
        },
        reason: {
          type: 'string',
          description: 'Brief reason why this product fits the customer needs',
        },
      },
      required: ['productId', 'reason'],
    },
  },
]

export function executeGetProducts() {
  return products.map((p) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    shortDescription: p.shortDescription,
    category: p.category,
    features: p.features,
  }))
}

export function executeRecommendProduct(productId: number) {
  return products.find((p) => p.id === productId) ?? null
}
