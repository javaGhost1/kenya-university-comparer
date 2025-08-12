import React, { useEffect, useState } from 'react';
import { View, FlatList, ActivityIndicator } from 'react-native';
import { getUniversities } from '../services/firestoreService';
import UniversityCard from '../components/UniversityCard';

export default function HomeScreen() {
  const [universities, setUniversities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getUniversities();
      setUniversities(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <FlatList
        data={universities}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <UniversityCard university={item} />}
      />
    </View>
  );
}
