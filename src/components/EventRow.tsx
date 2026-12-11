import React, { memo } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { type CampusEvent } from '../data/events';

type EventRowProps = {
  event: CampusEvent;
  saved: boolean;
  onOpen: (id: number) => void;
  onToggleSaved: (id: number) => void;
};

export const EventRow = memo(function EventRow({
  event,
  saved,
  onOpen,
  onToggleSaved,
}: EventRowProps) {
  return (
    <Pressable
      style={styles.card}
      onPress={() => onOpen(event.id)}
      onLongPress={() => onToggleSaved(event.id)}
    >
      <View style={styles.info}>
        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.meta}>{event.date}</Text>
      </View>

      <Pressable
        style={[styles.saveButton, saved && styles.savedButton]}
        onPress={() => onToggleSaved(event.id)}
      >
        <Text style={[styles.saveText, saved && styles.savedText]}>
          {saved ? 'Saved' : 'Save'}
        </Text>
      </Pressable>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    backgroundColor: '#fff',
  },
  info: {
    flex: 1,
    paddingRight: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  meta: {
    fontSize: 13,
    color: '#666',
  },
  saveButton: {
    minHeight: 44,
    minWidth: 72,
    borderWidth: 1,
    borderColor: '#007AFF',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  savedButton: {
    backgroundColor: '#007AFF',
  },
  saveText: {
    color: '#007AFF',
    fontWeight: '600',
    fontSize: 14,
  },
  savedText: {
    color: '#fff',
  },
});