import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, Button, Text, useTheme } from 'react-native-paper';
import { useRoute } from '@react-navigation/native';
import { EntryDetailScreenProps } from '../navigation/types';
// Assume you have a function to get/update an entry in your store/db service
// import { getEntryById, updateEntryInDb } from '../services';

const EntryDetailScreen = () => {
  const route = useRoute<EntryDetailScreenProps['route']>();
  const { entryId, categoryId } = route.params;
  const { colors } = useTheme();

  const [isEditing, setIsEditing] = useState(!entryId); // Edit mode if new entry
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  // ... other fields like tags, priority

  useEffect(() => {
    if (entryId) {
      // Fetch the existing entry data and populate the state
      // const entry = getEntryById(entryId);
      // setTitle(entry.title);
      // setContent(entry.content);
      setTitle('React Native Best Practices'); // Placeholder
      setContent('1. Use TypeScript...\n2. Structure with Atomic Design...'); // Placeholder
    }
  }, [entryId]);

  const handleSave = () => {
    // Logic to save new or updated entry
    // if (entryId) { updateEntryInDb(...) } else { addNewEntry(...) }
    setIsEditing(false);
  };

  if (!isEditing) {
    return (
      <ScrollView style={styles.container}>
        <Text variant="headlineSmall" style={styles.title}>{title}</Text>
        <Text variant="bodyLarge" style={styles.content}>{content}</Text>
        <Button mode="contained" onPress={() => setIsEditing(true)} style={styles.button}>
          Edit
        </Button>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <TextInput
        label="Title"
        value={title}
        onChangeText={setTitle}
        mode="outlined"
        style={styles.input}
      />
      <TextInput
        label="Content"
        value={content}
        onChangeText={setContent}
        mode="outlined"
        multiline
        numberOfLines={10}
        style={styles.input}
      />
      {/* Add inputs for tags, priority dropdown, etc. */}
      <Button mode="contained" onPress={handleSave} style={styles.button}>
        Save Entry
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { marginBottom: 16, fontWeight: 'bold' },
  content: { marginBottom: 24, lineHeight: 24 },
  input: { marginBottom: 16 },
  button: { marginTop: 8 },
});

export default EntryDetailScreen;