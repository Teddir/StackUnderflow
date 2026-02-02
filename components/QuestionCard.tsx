import { Question } from '@/context/StoreContext';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from './themed-text';
import { IconSymbol } from './ui/icon-symbol';

interface QuestionCardProps {
  question: Question;
}

export function QuestionCard({ question }: QuestionCardProps) {
  const router = useRouter();
  const cardBg = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');
  const primary = useThemeColor({}, 'primary');
  const metaColor = useThemeColor({}, 'meta');
  const success = useThemeColor({}, 'success');
  // const warning = useThemeColor({}, 'warning');
  // const error = useThemeColor({}, 'error');

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'open':
        return { color: success, icon: 'checkmark.circle.fill' as const };
      case 'answered':
        return { color: primary, icon: 'bubble.left.fill' as const };
      case 'closed':
        return { color: metaColor, icon: 'xmark.circle.fill' as const };
      default:
        return { color: metaColor, icon: 'checkmark.circle.fill' as const };
    }
  };

  const statusConfig = getStatusConfig(question.status);

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: cardBg, borderColor }]}
      onPress={() => router.push(`/questions/${question.id}`)}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <View style={[styles.statusBadge, { backgroundColor: statusConfig.color + '20' }]}>
          <IconSymbol name={statusConfig.icon} size={12} color={statusConfig.color} />
          <ThemedText style={[styles.statusText, { color: statusConfig.color }]}>
            {question.status.toUpperCase()}
          </ThemedText>
        </View>
        <View style={styles.metaRow}>
          <IconSymbol name="clock.fill" size={12} color={metaColor} />
          <ThemedText style={styles.date}>
            {new Date(question.createdAt).toLocaleDateString()}
          </ThemedText>
        </View>
      </View>

      <ThemedText type="subtitle" style={styles.title} numberOfLines={1}>
        {question.title}
      </ThemedText>

      <ThemedText numberOfLines={2} style={styles.desc}>
        {question.description}
      </ThemedText>

      <View style={styles.footer}>
        <View style={styles.authorContainer}>
          <View style={[styles.avatar, { backgroundColor: primary + '20' }]}>
            <IconSymbol name="person.fill" size={14} color={primary} />
          </View>
          <ThemedText style={styles.author}>{question.userId}</ThemedText>
        </View>
        <IconSymbol name="chevron.right" size={16} color={metaColor} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 16,
    // iOS Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    // Android Elevation
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  date: {
    fontSize: 12,
    opacity: 0.7,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    lineHeight: 24,
  },
  desc: {
    fontSize: 14,
    opacity: 0.6,
    marginBottom: 16,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
  },
  authorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  author: {
    fontSize: 13,
    fontWeight: '600',
    opacity: 0.8,
  },
});
