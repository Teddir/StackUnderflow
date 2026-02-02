import { QuestionCard } from '@/components/QuestionCard';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Question, useStore } from '@/context/StoreContext';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, Platform, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  const { questions } = useStore();
  const [filter, setFilter] = useState<'all' | 'open' | 'answered'>('all');

  const background = useThemeColor({}, 'background');
  const primary = useThemeColor({}, 'primary');
  const surface = useThemeColor({}, 'surface');
  const border = useThemeColor({}, 'border');
  const textColor = useThemeColor({}, 'text');

  const filteredQuestions = questions.filter(q => {
    if (filter === 'all') return true;
    return q.status === filter;
  });

  const renderItem = ({ item }: { item: Question }) => (
    <QuestionCard question={item} />
  );

  return (
    <ThemedView style={[styles.container, { backgroundColor: background }]}>
      <View style={styles.header}>
        <View>
          <ThemedText style={styles.greeting}>Welcome to</ThemedText>
          <ThemedText type="title" style={styles.title}>Stack Underflow</ThemedText>
        </View>
        <TouchableOpacity
          style={[styles.profileButton, { backgroundColor: surface, borderColor: border }]}
          onPress={() => router.push('/(tabs)/profile')}
        >
          <IconSymbol name="person.fill" size={20} color={primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.filterWrapper}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={['all', 'open', 'answered']}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.filterList}
          renderItem={({ item: f }) => (
            <TouchableOpacity
              onPress={() => setFilter(f as any)}
              style={[
                styles.filterPill,
                {
                  backgroundColor: filter === f ? primary : surface,
                  borderColor: filter === f ? primary : border
                }
              ]}
            >
              <ThemedText
                style={[
                  styles.filterText,
                  { color: filter === f ? '#fff' : textColor, opacity: filter === f ? 1 : 0.6 }
                ]}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </ThemedText>
            </TouchableOpacity>
          )}
        />
      </View>

      <FlatList
        data={filteredQuestions}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <IconSymbol name="bubble.left.fill" size={48} color={border} />
            <ThemedText style={styles.emptyText}>No questions found in this category.</ThemedText>
          </View>
        }
      />

      <TouchableOpacity
        style={[styles.fab, { backgroundColor: primary }]}
        onPress={() => router.push('/(tabs)/create')}
        activeOpacity={0.8}
      >
        <IconSymbol name="plus.circle.fill" size={24} color="#fff" />
        <ThemedText style={styles.fabText}>Ask Question</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'web' ? 40 : 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  greeting: {
    fontSize: 14,
    opacity: 0.6,
    fontWeight: '500',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  profileButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  filterWrapper: {
    marginBottom: 20,
  },
  filterList: {
    paddingHorizontal: 20,
  },
  filterPill: {
    paddingHorizontal: 20,
    borderRadius: 25,
    borderWidth: 1,
    marginRight: 8,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 100, // Space for FAB
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
    gap: 16,
  },
  emptyText: {
    fontSize: 16,
    opacity: 0.4,
    textAlign: 'center',
    maxWidth: '80%',
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 30,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  fabText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
