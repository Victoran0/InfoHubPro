import React, { useEffect } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { ActivityIndicator, FAB, Text } from 'react-native-paper';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { useAppStore } from '../store/useAppStore';
import CategoryCard from '../components/molecules/CategoryCard';

const CategoriesScreen = () => {
  const navigation = useNavigation();
  const { categories, isLoading, fetchCategories } = useAppStore();
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      fetchCategories();
    }
  }, [isFocused]);

  if (isLoading) {
    return <ActivityIndicator animating={true} size="large" style={styles.loader} />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <CategoryCard
            category={item}
            onPress={() => navigation.navigate('EntryList', { categoryId: item.id, categoryName: item.name })}
          />
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No categories found. Add one!</Text>}
        contentContainerStyle={{ paddingBottom: 80 }}
      />
      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => { /* Navigate to AddCategory screen */ }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  fab: { position: 'absolute', margin: 16, right: 0, bottom: 0 },
  emptyText: { textAlign: 'center', marginTop: 50, fontSize: 16 },
});

export default CategoriesScreen;