import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function UniversityCard({ university }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{university.name}</Text>
      <Text>{university.location}</Text>
      <Text>Rating: {university.rating}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    marginBottom: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 2,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
  },
});
