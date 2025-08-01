import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Text, Card, Button } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require('../assets/logo.png')} style={styles.logo} />
        <Text variant="headlineMedium">InfoHub Pro</Text>
        <Text variant="titleMedium">Your Personal Knowledge Manager</Text>
      </View>

      <Card style={styles.card}>
        <Card.Title title="Dashboard Metrics" />
        <Card.Content>
          <View style={styles.metricRow}>
            <Icon name="folder-multiple" size={24} />
            <Text style={styles.metricText}>Categories Created: 12</Text>
          </View>
          <View style={styles.metricRow}>
            <Icon name="file-document" size={24} />
            <Text style={styles.metricText}>Total Entries: 156</Text>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="Quick Actions" />
        <Card.Actions>
          <Button icon="plus-circle-outline">Add Entry</Button>
          <Button icon="magnify">Search</Button>
        </Card.Actions>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { alignItems: 'center', marginBottom: 24 },
  logo: { width: 100, height: 100, marginBottom: 8 },
  card: { marginBottom: 16 },
  metricRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  metricText: { marginLeft: 16, fontSize: 16 },
});

export default HomeScreen;