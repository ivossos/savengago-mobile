import React, { useState, useEffect, useRef, useCallback } from 'react'
import {
  View, Text, TextInput, TouchableOpacity, FlatList,
  StyleSheet, KeyboardAvoidingView, Platform, ActivityIndicator,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Markdown from 'react-native-markdown-display'
import { sendChat, ChatMessage } from '../api/chat'
import { loadHistory, saveHistory, StoredMessage } from '../utils/chatStorage'
import { COLORS } from '../constants/labels'
import { BASE_URL } from '../api/client'

const WELCOME: StoredMessage = {
  role: 'assistant',
  content: 'Olá! Sou o EPM Copilot. Posso consultar dados de vendas e planejamento do Grupo Savegnago. Como posso ajudar?',
  timestamp: Date.now(),
}

export default function ChatScreen() {
  const [messages, setMessages] = useState<StoredMessage[]>([WELCOME])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const listRef = useRef<FlatList>(null)

  useEffect(() => {
    loadHistory().then((h) => { if (h.length > 0) setMessages(h) })
  }, [])

  const send = useCallback(async () => {
    const text = input.trim()
    if (!text || loading) return
    setInput('')

    const userMsg: StoredMessage = { role: 'user', content: text, timestamp: Date.now() }
    const nextMessages = [...messages, userMsg]
    setMessages(nextMessages)
    setLoading(true)

    try {
      const apiMessages: ChatMessage[] = nextMessages.map(({ role, content }) => ({ role, content }))
      const reply = await sendChat(apiMessages)
      const assistantMsg: StoredMessage = { role: 'assistant', content: reply, timestamp: Date.now() }
      const finalMessages = [...nextMessages, assistantMsg]
      setMessages(finalMessages)
      await saveHistory(finalMessages)
    } catch (e: any) {
      const errMsg: StoredMessage = {
        role: 'assistant',
        content: `⚠️ Erro: ${e.message ?? 'Falha ao conectar com o servidor.'}`,
        timestamp: Date.now(),
      }
      setMessages([...nextMessages, errMsg])
    } finally {
      setLoading(false)
    }
  }, [input, loading, messages])

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>EPM Copilot</Text>
        <View style={styles.badge}>
          <View style={[styles.dot, { backgroundColor: COLORS.success }]} />
          <Text style={styles.badgeText}>FastAPI</Text>
        </View>
      </View>

      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(_, i) => String(i)}
        contentContainerStyle={styles.messageList}
        onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.role === 'user' ? styles.userBubble : styles.assistantBubble]}>
            {item.role === 'assistant' ? (
              <Markdown style={markdownStyles}>{item.content}</Markdown>
            ) : (
              <Text style={styles.userText}>{item.content}</Text>
            )}
          </View>
        )}
      />

      {loading && (
        <View style={styles.typingBar}>
          <ActivityIndicator size="small" color={COLORS.accent} />
          <Text style={styles.typingText}>EPM Copilot está respondendo...</Text>
        </View>
      )}

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Pergunte sobre vendas, EPBCS..."
            placeholderTextColor={COLORS.muted}
            multiline
            editable={!loading}
          />
          <TouchableOpacity
            style={[styles.sendBtn, (!input.trim() || loading) && styles.sendBtnDisabled]}
            onPress={send}
            disabled={!input.trim() || loading}
          >
            {loading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.sendIcon}>↑</Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  headerTitle: { fontSize: 18, fontWeight: '700', color: COLORS.text },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  badgeText: { fontSize: 12, color: COLORS.textSecondary },
  typingBar: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#eff6ff', paddingHorizontal: 16, paddingVertical: 8 },
  typingText: { fontSize: 12, color: '#1e40af' },
  messageList: { padding: 16, gap: 12 },
  bubble: { maxWidth: '85%', padding: 12, borderRadius: 16 },
  userBubble: { alignSelf: 'flex-end', backgroundColor: COLORS.primary, borderBottomRightRadius: 4 },
  assistantBubble: { alignSelf: 'flex-start', backgroundColor: COLORS.card, borderBottomLeftRadius: 4, borderWidth: 1, borderColor: COLORS.border },
  userText: { color: '#fff', fontSize: 14, lineHeight: 20 },
  inputRow: { flexDirection: 'row', alignItems: 'flex-end', padding: 12, backgroundColor: COLORS.card, borderTopWidth: 1, borderTopColor: COLORS.border, gap: 8 },
  input: { flex: 1, backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, fontSize: 14, color: COLORS.text, maxHeight: 120 },
  sendBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: COLORS.accent, alignItems: 'center', justifyContent: 'center' },
  sendBtnDisabled: { backgroundColor: COLORS.border },
  sendIcon: { color: '#fff', fontSize: 18, fontWeight: '700' },
})

const markdownStyles = {
  body: { color: COLORS.text, fontSize: 14, lineHeight: 20 },
  strong: { fontWeight: '700' as const },
  code_inline: { backgroundColor: '#e2e8f0', borderRadius: 3, paddingHorizontal: 4, fontSize: 12 },
}
