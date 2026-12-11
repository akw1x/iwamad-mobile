import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';
import { router } from 'expo-router';
import { useChat } from '../hooks/useChat';
import { sendMessage } from '../lib/chat';
import { askNotificationPermission } from '../lib/notifications';
import { useAuth } from '../context/AuthContext';

interface ChatPanelProps {
  eventId: number;
  eventTitle: string;
}

export function ChatPanel({ eventId, eventTitle }: ChatPanelProps) {
  const [text, setText] = useState('');
  const { messages, status } = useChat(eventId, eventTitle);
  const { user } = useAuth();

  useEffect(() => {
    askNotificationPermission();
  }, []);

  const trimmed = text.trim();
  const isDisabled = trimmed.length === 0;

  const handleSend = () => {
    if (isDisabled) {
      return;
    }
    sendMessage(eventId, trimmed);
    setText('');
  };

  const newestFirst = [...messages].reverse();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Live chat</Text>

      {user ? (
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={text}
            onChangeText={setText}
            placeholder="Write a message"
            placeholderTextColor="#888"
            maxLength={200}
          />
          <Pressable
            onPress={handleSend}
            disabled={isDisabled}
            style={[styles.sendButton, isDisabled && styles.sendButtonDisabled]}
          >
            <Text style={styles.sendText}>Send</Text>
          </Pressable>
        </View>
      ) : (
        <Pressable
          style={styles.signInButton}
          onPress={() => router.push('/login')}
        >
          <Text style={styles.sendText}>Sign in to chat</Text>
        </Pressable>
      )}

      {status === 'connecting' && (
        <Text style={styles.statusText}>Connecting</Text>
      )}

      {status === 'error' && (
        <Text style={styles.errorText}>Chat unavailable</Text>
      )}

      {status === 'live' && newestFirst.length === 0 && (
        <Text style={styles.statusText}>No messages yet</Text>
      )}

      {newestFirst.map((msg) => (
        <View key={msg.id} style={styles.messageRow}>
          <Text style={styles.messageText}>
            {msg.author}: {msg.text}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  input: {
    flex: 1,
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  sendButton: {
    minHeight: 44,
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  signInButton: {
    minHeight: 44,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  sendButtonDisabled: {
    backgroundColor: '#b0c4de',
  },
  sendText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  statusText: {
    color: '#666',
    fontSize: 14,
    marginVertical: 8,
  },
  errorText: {
    color: 'red',
    fontSize: 14,
    marginVertical: 8,
  },
  messageRow: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  messageText: {
    fontSize: 15,
    color: '#222',
  },
});