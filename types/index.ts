export interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: Date
  artifacts?: Artifact[]
  isStreaming?: boolean
}

export interface Artifact {
  id: string
  type: 'code' | 'markdown' | 'table'
  title?: string
  content: string
  language?: string
  isExpanded?: boolean
}

export interface Chat {
  id: string
  title: string
  messages: Message[]
  createdAt: Date
  updatedAt: Date
}

export interface SearchResult {
  id: string
  text: string
  type: 'query' | 'mention'
  metadata?: any
}