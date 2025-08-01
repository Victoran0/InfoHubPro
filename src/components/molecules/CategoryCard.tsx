import React from 'react';
import { Card, Text, ProgressBar, useTheme } from 'react-native-paper';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Category } from '../../database/types';

type Props = {
  category: Category;
  onPress: () => void;
};

const CategoryCard = ({ category, onPress }: Props) => {
  const { colors } = useTheme();
  return (
    <TouchableOpacity onPress={onPress}>
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.header}>
            <Icon name={category.icon || 'folder'} size={24} color={category.color || colors.primary} />
            <Text variant="titleMedium" style={styles.title}>{category.name}</Text>
          </View>
          <Text variant="bodyMedium" style={styles.description}>{category.description}</Text>
          {/* Example of progress bar from mockups */}
          <ProgressBar progress={0.5} color={colors.primary} style={styles.progress} />
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: { margin: 8 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  title: { marginLeft: 8, fontWeight: 'bold' },
  description: { color: '#666', marginBottom: 12 },
  progress: { height: 8, borderRadius: 4 },
});

export default CategoryCard;