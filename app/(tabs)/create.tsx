import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useAuth } from '@/context/AuthContext';
import { useStore } from '@/context/StoreContext';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

export default function CreateScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const { addQuestion } = useStore();
  const { user } = useAuth();
  const router = useRouter();

  const background = useThemeColor({}, 'background');
  const surface = useThemeColor({}, 'surface');
  const primary = useThemeColor({}, 'primary');
  const border = useThemeColor({}, 'border');
  const textColor = useThemeColor({}, 'text');
  const meta = useThemeColor({}, 'meta');

  const handleSubmit = () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert('Hold on', 'Please provide both a title and a description for your question.');
      return;
    }

    if (!user) {
      Alert.alert('Login required', 'You must be logged in to post a question.');
      return;
    }

    addQuestion(title, description, user.username);
    setTitle('');
    setDescription('');
    router.replace('/(tabs)');
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor: background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <ThemedText style={styles.title}>Ask a Question</ThemedText>
            <ThemedText style={styles.subtitle}>Be specific and imagine you’re asking a person.</ThemedText>
          </View>

          <View style={[styles.formCard, { backgroundColor: surface, borderColor: border }]}>
            <View style={styles.inputGroup}>
              <ThemedText style={styles.label}>Title</ThemedText>
              <ThemedText style={styles.inputHint}>Be specific and clear about what you&apos;re asking.</ThemedText>
              <TextInput
                style={[styles.input, { color: textColor, borderColor: border, backgroundColor: background }]}
                placeholder="e.g. How to use reanimated in Expo?"
                placeholderTextColor={meta}
                value={title}
                onChangeText={setTitle}
                maxLength={100}
              />
            </View>

            <View style={styles.inputGroup}>
              <ThemedText style={styles.label}>Description</ThemedText>
              <ThemedText style={styles.inputHint}>Include all information someone would need to answer.</ThemedText>
              <TextInput
                style={[styles.input, styles.textArea, { color: textColor, borderColor: border, backgroundColor: background }]}
                placeholder="Describe your problem, what you've tried, and what you're expecting..."
                placeholderTextColor={meta}
                value={description}
                onChangeText={setDescription}
                multiline
                textAlignVertical="top"
              />
            </View>

            <TouchableOpacity
              style={[styles.postButton, { backgroundColor: primary }, (!title.trim() || !description.trim()) && { opacity: 0.6 }]}
              onPress={handleSubmit}
              activeOpacity={0.8}
            >
              <IconSymbol name="paperplane.fill" size={18} color="#fff" />
              <ThemedText style={styles.postButtonText}>Post Question</ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => router.back()}
            >
              <ThemedText style={[styles.cancelButtonText, { color: meta }]}>Cancel</ThemedText>
            </TouchableOpacity>
          </View>

          <View style={styles.tipsSection}>
            <ThemedText style={styles.tipsTitle}>Tips for better questions</ThemedText>
            {[
              'Summarize your problem in a one-line title.',
              'Describe what you’ve tried so far.',
              'Be polite and clear.'
            ].map((tip, i) => (
              <View key={i} style={styles.tipItem}>
                <View style={[styles.dot, { backgroundColor: primary }]} />
                <ThemedText style={styles.tipText}>{tip}</ThemedText>
              </View>
            ))}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: Platform.OS === 'web' ? 40 : 60,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
    paddingVertical: 8,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.6,
    lineHeight: 22,
  },
  formCard: {
    padding: 24,
    borderRadius: 24,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  inputHint: {
    fontSize: 13,
    opacity: 0.5,
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
  },
  textArea: {
    minHeight: 180,
  },
  postButton: {
    height: 56,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 8,
  },
  postButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 17,
  },
  cancelButton: {
    alignItems: 'center',
    marginTop: 20,
  },
  cancelButtonText: {
    fontSize: 15,
    fontWeight: '600',
  },
  tipsSection: {
    marginTop: 40,
    paddingHorizontal: 8,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  tipText: {
    fontSize: 14,
    opacity: 0.7,
  },
});
