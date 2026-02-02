import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useAuth } from '@/context/AuthContext';
import { useStore } from '@/context/StoreContext';
import { useThemeColor } from '@/hooks/use-theme-color';
import React from 'react';
import { Platform, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { questions, comments } = useStore();

  const background = useThemeColor({}, 'background');
  const surface = useThemeColor({}, 'surface');
  const primary = useThemeColor({}, 'primary');
  const error = useThemeColor({}, 'error');
  const border = useThemeColor({}, 'border');
  // const textColor = useThemeColor({}, 'text');
  const meta = useThemeColor({}, 'meta');

  const userQuestions = questions.filter(q => q.userId === user?.username);
  const userComments = comments.filter(c => c.userId === user?.username);

  const stats = [
    { label: 'Questions', value: userQuestions.length, icon: 'paperplane.fill' as const },
    { label: 'Comments', value: userComments.length, icon: 'bubble.left.fill' as const },
    { label: 'Reputation', value: 124, icon: 'checkmark.circle.fill' as const },
  ];

  return (
    <ThemedView style={[styles.container, { backgroundColor: background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={[styles.avatarGlow, { shadowColor: primary }]}>
            <View style={[styles.avatarContainer, { backgroundColor: surface, borderColor: primary }]}>
              <IconSymbol name="person.circle.fill" size={80} color={primary} />
            </View>
          </View>
          <ThemedText style={styles.username}>{user?.username || 'Community Member'}</ThemedText>
          <ThemedText style={styles.userRole}>Contributor</ThemedText>
        </View>

        <View style={styles.statsContainer}>
          {stats.map((stat, i) => (
            <View key={i} style={[styles.statCard, { backgroundColor: surface, borderColor: border }]}>
              <View style={[styles.statIcon, { backgroundColor: primary + '10' }]}>
                <IconSymbol name={stat.icon} size={16} color={primary} />
              </View>
              <ThemedText style={styles.statValue}>{stat.value}</ThemedText>
              <ThemedText style={styles.statLabel}>{stat.label}</ThemedText>
            </View>
          ))}
        </View>

        <View style={styles.menuContainer}>
          <ThemedText style={styles.sectionTitle}>Account Settings</ThemedText>

          <TouchableOpacity style={[styles.menuItem, { backgroundColor: surface, borderColor: border }]}>
            <View style={styles.menuItemLeft}>
              <IconSymbol name="person.fill" size={20} color={meta} />
              <ThemedText style={styles.menuItemText}>Edit Profile</ThemedText>
            </View>
            <IconSymbol name="chevron.right" size={16} color={meta} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuItem, styles.logoutItem, { backgroundColor: surface, borderColor: border }]}
            onPress={logout}
          >
            <View style={styles.menuItemLeft}>
              <IconSymbol name="xmark.circle.fill" size={20} color={error} />
              <ThemedText style={[styles.menuItemText, { color: error }]}>Logout</ThemedText>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: Platform.OS === 'web' ? 40 : 80,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  avatarGlow: {
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    marginBottom: 16,
  },
  avatarContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  username: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 4,
  },
  userRole: {
    fontSize: 14,
    opacity: 0.5,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 40,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
  },
  statIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.5,
    fontWeight: '600',
  },
  menuContainer: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    opacity: 0.4,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginLeft: 8,
    marginBottom: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuItemText: {
    fontSize: 16,
    fontWeight: '600',
  },
  logoutItem: {
    marginTop: 8,
  },
});
