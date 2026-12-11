import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { useEvents } from '../../src/hooks/useEvents';
import { useSavedIds } from '../../src/hooks/useSavedIds';
import { EventRow } from '../../src/components/EventRow';

function openEvent(id: number) {
  router.push(`/events/${id}`);
}

export default function EventsScreen() {
  const [search, setSearch] = useState('');
  const [onlySaved, setOnlySaved] = useState(false);
  const { savedIds, toggleSaved } = useSavedIds();

  const { data, isPending, isError, error, refetch, isRefetching } = useEvents();

  const filteredEvents = useMemo(() => {
    const list = data ?? [];
    const q = search.trim().toLowerCase();
    return list.filter((ev) => {
      if (onlySaved && !savedIds.includes(ev.id)) {
        return false;
      }
      if (q && !ev.title.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [data, search, onlySaved, savedIds]);

  if (isPending) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.statusText}>Loading events...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>
          {error instanceof Error ? error.message : 'Failed to load events'}
        </Text>
        <Pressable style={styles.retryButton} onPress={() => refetch()}>
          <Text style={styles.retryText}>Try again</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        value={search}
        onChangeText={setSearch}
        placeholder="Search events"
        placeholderTextColor="#888"
      />

      <Pressable
        style={[styles.filterButton, onlySaved && styles.filterButtonActive]}
        onPress={() => setOnlySaved((prev) => !prev)}
      >
        <Text
          style={[styles.filterText, onlySaved && styles.filterTextActive]}
        >
          {onlySaved ? 'Showing saved' : 'Show saved only'}
        </Text>
      </Pressable>

      <FlatList
        data={filteredEvents}
        keyExtractor={(item) => String(item.id)}
        onRefresh={refetch}
        refreshing={isRefetching}
        renderItem={({ item }) => (
          <EventRow
            event={item}
            saved={savedIds.includes(item.id)}
            onOpen={openEvent}
            onToggleSaved={toggleSaved}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No events found</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  statusText: {
    marginTop: 10,
    fontSize: 15,
    color: '#555',
  },
  errorText: {
    color: 'red',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 12,
  },
  retryButton: {
    minHeight: 44,
    paddingHorizontal: 20,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  retryText: {
    color: '#fff',
    fontWeight: '600',
  },
  searchInput: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  filterButton: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#007AFF',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  filterButtonActive: {
    backgroundColor: '#007AFF',
  },
  filterText: {
    color: '#007AFF',
    fontWeight: '600',
    fontSize: 15,
  },
  filterTextActive: {
    color: '#fff',
  },
  emptyText: {
    textAlign: 'center',
    color: '#666',
    marginTop: 24,
    fontSize: 15,
  },
});