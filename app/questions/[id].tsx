import { CommentItem } from '@/components/CommentItem';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useAuth } from '@/context/AuthContext';
import { useStore } from '@/context/StoreContext';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Platform, ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

export default function QuestionDetailScreen() {
  const { id } = useLocalSearchParams();
  const { getQuestion, getCommentsForQuestion, addComment, updateQuestion, updateComment } = useStore();
  const { user } = useAuth();
  const router = useRouter();

  const questionId = Array.isArray(id) ? id[0] : id;
  const question = getQuestion(questionId);
  const comments = getCommentsForQuestion(questionId);

  const [newComment, setNewComment] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  const background = useThemeColor({}, 'background');
  const surface = useThemeColor({}, 'surface');
  const primary = useThemeColor({}, 'primary');
  const border = useThemeColor({}, 'border');
  const textColor = useThemeColor({}, 'text');
  const meta = useThemeColor({}, 'meta');
  const success = useThemeColor({}, 'success');
  const error = useThemeColor({}, 'error');

  useEffect(() => {
    if (question) {
      setEditTitle(question.title);
      setEditDescription(question.description);
    }
  }, [question]);

  if (!question) {
    return (
      <ThemedView style={[styles.container, { backgroundColor: background, justifyContent: 'center', alignItems: 'center' }]}>
        <IconSymbol name="xmark.circle.fill" size={64} color={error} />
        <ThemedText style={styles.errorTitle}>Question not found</ThemedText>
        <TouchableOpacity onPress={() => router.back()} style={[styles.backBtn, { backgroundColor: primary }]}>
          <ThemedText style={styles.backBtnText}>Go Back</ThemedText>
        </TouchableOpacity>
      </ThemedView>
    );
  }

  const isOwner = user?.username === question.userId;

  const handlePostComment = () => {
    if (!newComment.trim()) return;
    if (!user) {
      Alert.alert("Login required", "You must be logged in to comment.");
      return;
    }
    addComment(questionId, newComment, user.username);
    setNewComment('');
  };

  const handleSaveEdit = () => {
    if (!editTitle.trim()) {
      Alert.alert("Error", "Title cannot be empty.");
      return;
    }
    updateQuestion(questionId, { title: editTitle, description: editDescription });
    setIsEditing(false);
  };

  const statusColors = {
    open: success,
    answered: primary,
    closed: meta,
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor: background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* Navigation Header */}
        <View style={styles.navHeader}>
          <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
            <IconSymbol name="chevron.right" size={24} color={textColor} style={{ transform: [{ rotate: '180deg' }] }} />
          </TouchableOpacity>
          <ThemedText style={styles.navTitle}>Question Detail</ThemedText>
          <View style={{ width: 40 }} />
        </View>

        {/* Question Header */}
        <View style={[styles.card, { backgroundColor: surface, borderColor: border }]}>
          {isEditing ? (
            <View>
              <ThemedText style={styles.label}>Edit Title</ThemedText>
              <TextInput
                style={[styles.input, { color: textColor, borderColor: primary }]}
                value={editTitle}
                onChangeText={setEditTitle}
                placeholder="Title"
                placeholderTextColor={meta}
              />
              <ThemedText style={styles.label}>Edit Description</ThemedText>
              <TextInput
                style={[styles.input, styles.textArea, { color: textColor, borderColor: primary }]}
                value={editDescription}
                onChangeText={setEditDescription}
                multiline
                placeholder="What's your question about?"
                placeholderTextColor={meta}
              />
              <View style={styles.editActions}>
                <TouchableOpacity onPress={handleSaveEdit} style={[styles.actionButton, { backgroundColor: success }]}>
                  <ThemedText style={styles.actionButtonText}>Save Changes</ThemedText>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setIsEditing(false)} style={[styles.actionButton, { backgroundColor: border }]}>
                  <ThemedText style={[styles.actionButtonText, { color: textColor }]}>Cancel</ThemedText>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <>
              <View style={styles.qHeaderRow}>
                <View style={[styles.statusBadge, { backgroundColor: statusColors[question.status] + '20' }]}>
                  <ThemedText style={[styles.statusTabText, { color: statusColors[question.status] }]}>
                    {question.status.toUpperCase()}
                  </ThemedText>
                </View>
                <ThemedText style={styles.qDate}>{new Date(question.createdAt).toLocaleDateString()}</ThemedText>
              </View>

              <ThemedText style={styles.qTitle}>{question.title}</ThemedText>

              <View style={styles.authorRow}>
                <View style={[styles.avatarSmall, { backgroundColor: primary + '15' }]}>
                  <IconSymbol name="person.fill" size={14} color={primary} />
                </View>
                <ThemedText style={styles.authorName}>Asked by <ThemedText style={{ fontWeight: '700' }}>{question.userId}</ThemedText></ThemedText>
              </View>

              <ThemedText style={styles.qDesc}>{question.description}</ThemedText>

              {isOwner && (
                <View style={[styles.ownerTools, { borderTopColor: border }]}>
                  <TouchableOpacity onPress={() => setIsEditing(true)} style={[styles.toolBtn, { backgroundColor: primary + '10' }]}>
                    <IconSymbol name="paperplane.fill" size={16} color={primary} />
                    <ThemedText style={[styles.toolBtnText, { color: primary }]}>Edit</ThemedText>
                  </TouchableOpacity>

                  <View style={styles.statusPicker}>
                    {(['open', 'answered', 'closed'] as const).map(s => (
                      <TouchableOpacity
                        key={s}
                        onPress={() => updateQuestion(questionId, { status: s })}
                        style={[
                          styles.statusSelector,
                          { borderColor: question.status === s ? statusColors[s] : border },
                          question.status === s && { backgroundColor: statusColors[s] + '15' }
                        ]}
                      >
                        <ThemedText style={[
                          styles.statusSelectorText,
                          { color: question.status === s ? statusColors[s] : meta }
                        ]}>
                          {s}
                        </ThemedText>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              )}
            </>
          )}
        </View>

        {/* Discussion Section */}
        <View style={styles.discussionHeader}>
          <IconSymbol name="bubble.left.fill" size={20} color={textColor} />
          <ThemedText style={styles.discussionTitle}>{comments.length} Comments</ThemedText>
        </View>

        <View style={styles.commentsList}>
          {comments.map(comment => (
            <CommentItem
              key={comment.id}
              comment={comment}
              isCurrentUser={user?.username === comment.userId}
              onUpdate={(newContent) => updateComment(comment.id, newContent)}
            />
          ))}

          {comments.length === 0 && (
            <View style={styles.emptyComments}>
              <ThemedText style={styles.emptyCommentsText}>No comments yet. Start the conversation!</ThemedText>
            </View>
          )}
        </View>

        {/* New Comment Input */}
        <View style={[styles.newCommentCard, { backgroundColor: surface, borderColor: border }]}>
          {user ? (
            <>
              <ThemedText style={styles.newCommentTitle}>Your Answer</ThemedText>
              <TextInput
                style={[styles.input, styles.newCommentInput, { color: textColor, borderColor: border, backgroundColor: background }]}
                placeholder="Share your thoughts..."
                placeholderTextColor={meta}
                value={newComment}
                onChangeText={setNewComment}
                multiline
              />
              <TouchableOpacity
                onPress={handlePostComment}
                style={[styles.postBtn, { backgroundColor: primary }, !newComment.trim() && { opacity: 0.5 }]}
                disabled={!newComment.trim()}
              >
                <ThemedText style={styles.postBtnText}>Post Answer</ThemedText>
              </TouchableOpacity>
            </>
          ) : (
            <View style={styles.loginPrompt}>
              <IconSymbol name="person.fill" size={32} color={meta} />
              <ThemedText style={styles.loginPromptText}>You need to be logged in to participate</ThemedText>
              <TouchableOpacity onPress={() => router.push('/login')} style={[styles.outlineBtn, { borderColor: primary }]}>
                <ThemedText style={{ color: primary, fontWeight: '700' }}>Log In</ThemedText>
              </TouchableOpacity>
            </View>
          )}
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
    padding: 20,
    paddingTop: Platform.OS === 'web' ? 40 : 60,
    paddingBottom: 40,
  },
  navHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  navTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  card: {
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: 32,
  },
  qHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusTabText: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  qDate: {
    fontSize: 13,
    opacity: 0.5,
  },
  qTitle: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 12,
    lineHeight: 32,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  avatarSmall: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  authorName: {
    fontSize: 14,
    opacity: 0.7,
  },
  qDesc: {
    fontSize: 16,
    lineHeight: 26,
    opacity: 0.9,
    marginBottom: 20,
  },
  ownerTools: {
    marginTop: 10,
    paddingTop: 20,
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toolBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    gap: 6,
  },
  toolBtnText: {
    fontWeight: '700',
    fontSize: 14,
  },
  statusPicker: {
    flexDirection: 'row',
    gap: 6,
  },
  statusSelector: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  statusSelectorText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  discussionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  discussionTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  commentsList: {
    marginBottom: 32,
  },
  emptyComments: {
    padding: 40,
    alignItems: 'center',
  },
  emptyCommentsText: {
    textAlign: 'center',
    opacity: 0.5,
    fontStyle: 'italic',
  },
  newCommentCard: {
    padding: 24,
    borderRadius: 24,
    borderWidth: 1,
  },
  newCommentTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 16,
  },
  newCommentInput: {
    borderRadius: 16,
    padding: 16,
    fontSize: 15,
    minHeight: 120,
    textAlignVertical: 'top',
    marginBottom: 16,
  },
  postBtn: {
    height: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  postBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
    opacity: 0.8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    fontSize: 16,
    marginBottom: 16,
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: 'top',
  },
  editActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  loginPrompt: {
    alignItems: 'center',
    gap: 12,
  },
  loginPromptText: {
    textAlign: 'center',
    opacity: 0.6,
    marginBottom: 8,
  },
  outlineBtn: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 2,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 16,
    marginBottom: 24,
  },
  backBtn: {
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 16,
  },
  backBtnText: {
    color: '#fff',
    fontWeight: '700',
  },
});
