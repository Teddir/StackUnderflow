import { Comment } from '@/context/StoreContext';
import { useThemeColor } from '@/hooks/use-theme-color';
import React, { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { ThemedText } from './themed-text';
import { IconSymbol } from './ui/icon-symbol';

interface CommentItemProps {
  comment: Comment;
  isCurrentUser: boolean;
  onUpdate: (content: string) => void;
}

export function CommentItem({ comment, isCurrentUser, onUpdate }: CommentItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(comment.content);

  const border = useThemeColor({}, 'border');
  const textColor = useThemeColor({}, 'text');
  const primary = useThemeColor({}, 'primary');
  const meta = useThemeColor({}, 'meta');
  const surface = useThemeColor({}, 'surface');
  const success = useThemeColor({}, 'success');
  // const error = useThemeColor({}, 'error');

  const handleSave = () => {
    if (editContent.trim()) {
      onUpdate(editContent);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditContent(comment.content);
    setIsEditing(false);
  };

  return (
    <View style={[styles.container, { borderBottomColor: border }]}>
      <View style={styles.sidebar}>
        <View style={[styles.avatar, { backgroundColor: primary + '10' }]}>
          <IconSymbol name="person.fill" size={14} color={primary} />
        </View>
        <View style={[styles.line, { backgroundColor: border }]} />
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <ThemedText style={styles.username}>{comment.userId}</ThemedText>
          <ThemedText style={styles.date}>{new Date(comment.createdAt).toLocaleDateString()}</ThemedText>
        </View>

        {isEditing ? (
          <View style={styles.editSection}>
            <TextInput
              style={[styles.input, { color: textColor, borderColor: primary, backgroundColor: surface }]}
              value={editContent}
              onChangeText={setEditContent}
              multiline
              autoFocus
            />
            <View style={styles.editButtons}>
              <TouchableOpacity onPress={handleSave} style={[styles.btn, { backgroundColor: success }]}>
                <ThemedText style={styles.btnText}>Save</ThemedText>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleCancel} style={[styles.btn, { backgroundColor: meta }]}>
                <ThemedText style={styles.btnText}>Cancel</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <>
            <ThemedText style={styles.commentText}>{comment.content}</ThemedText>
            {isCurrentUser && (
              <TouchableOpacity onPress={() => setIsEditing(true)} style={styles.editAnchor}>
                <IconSymbol name="paperplane.fill" size={12} color={primary} />
                <ThemedText style={[styles.editText, { color: primary }]}>Edit</ThemedText>
              </TouchableOpacity>
            )}
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  sidebar: {
    alignItems: 'center',
    width: 32,
    marginRight: 12,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  line: {
    flex: 1,
    width: 2,
    borderRadius: 1,
    opacity: 0.3,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  username: {
    fontSize: 14,
    fontWeight: '700',
  },
  date: {
    fontSize: 12,
    opacity: 0.5,
  },
  commentText: {
    fontSize: 15,
    lineHeight: 22,
    opacity: 0.9,
  },
  editSection: {
    marginTop: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    fontSize: 15,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  editButtons: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  btn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
    minWidth: 70,
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
  editAnchor: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
  },
  editText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
