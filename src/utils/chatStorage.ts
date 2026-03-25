import AsyncStorage from '@react-native-async-storage/async-storage'

const KEY = 'chat_history'

export interface StoredMessage {
  role: 'user' | 'assistant'
  content: string
  timestamp: number
}

export async function loadHistory(): Promise<StoredMessage[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as StoredMessage[]) : []
  } catch {
    return []
  }
}

export async function saveHistory(messages: StoredMessage[]): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(messages))
}

export async function clearHistory(): Promise<void> {
  await AsyncStorage.removeItem(KEY)
}
