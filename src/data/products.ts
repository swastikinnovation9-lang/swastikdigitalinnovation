export interface Product {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
  category: string
  features: string[]
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'CloudSync Pro',
    image: '/placeholder.png',
    description:
      "CloudSync Pro is an enterprise-grade file synchronization platform that keeps your team's data in perfect harmony across all devices and locations. With military-grade encryption, real-time collaboration features, and intelligent conflict resolution, CloudSync Pro ensures your files are always secure, up-to-date, and accessible from anywhere in the world.",
    shortDescription:
      'Enterprise file sync and share with end-to-end encryption and real-time collaboration.',
    price: 12000,
    category: 'Storage & Sync',
    features: [
      'End-to-end encryption',
      'Real-time collaboration',
      'Automatic conflict resolution',
      '99.99% uptime SLA',
      'Unlimited version history',
      'SSO & SAML support',
    ],
  },
  {
    id: 2,
    name: 'DataVault Analytics',
    image: '/placeholder.png',
    description:
      'Transform raw data into actionable business intelligence with DataVault Analytics. Our powerful platform combines intuitive drag-and-drop dashboards with advanced machine learning models, giving your team the insights they need to make confident, data-driven decisions. Connect to any data source in minutes and start uncovering trends that drive growth.',
    shortDescription:
      'AI-powered business intelligence platform with real-time dashboards and predictive analytics.',
    price: 24000,
    category: 'Analytics',
    features: [
      'ML-powered predictive insights',
      'Drag-and-drop dashboard builder',
      'Real-time data streaming',
      '200+ native integrations',
      'Natural language querying',
      'Automated anomaly detection',
    ],
  },
  {
    id: 3,
    name: 'SecureComm Enterprise',
    image: '/placeholder.png',
    description:
      'SecureComm Enterprise delivers military-grade encrypted communications for organizations that cannot afford to compromise on security. Built for regulated industries and security-conscious teams, it provides end-to-end encrypted messaging, video conferencing, and file transfer — all hosted on your own infrastructure or our private cloud.',
    shortDescription:
      'Zero-knowledge encrypted messaging and collaboration for security-critical teams.',
    price: 8000,
    category: 'Security & Compliance',
    features: [
      'Zero-knowledge architecture',
      'On-premise or private cloud',
      'HIPAA & SOC 2 compliant',
      'Encrypted video conferencing',
      'Secure file transfer',
      'Message retention policies',
    ],
  },
]

export default products
