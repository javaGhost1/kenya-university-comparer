import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet, Platform } from "react-native";
import{db} from "../config/firebaseConfig"
import {collection, getDocs} from "firebase/firestore"

export default function HomeScreen() {
  const [universities, setUniversities] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    const fetchData = async () => {
      const querySnapshot = await getDocs(collection(db, "universities"));
      const uniList = [];
      querySnapshot.forEach((doc) => {
        uniList.push({id: doc.id, ...doc.data()});
      });
      setUniversities(uniList);
      setFiltered(uniList);
    };
    fetchData();
    
  }, []);

  const filters = ["All", "Public", "Private", "Top Rated"];

  const applyFilter = (filter) => {
    setActiveFilter(filter);
    let data = universities;
    if (filter === "Public") data = universities.filter((u) => u.isPublic === true);
    if (filter === "Private") data = universities.filter((u) => u.isPublic === false);
    if (filter === "Top Rated") data = universities.filter((u) => u.rating >= 4.5);
    setFiltered(data);
  };

  const handleSearch = (text) => {
    setSearch(text);
    const searchFiltered = universities.filter((u) => 
        u.name.toLowerCase().includes(text.toLowerCase())
  );
  setFiltered(searchFiltered);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Search Bar */}
      <TextInput
        style={styles.searchBar}
        placeholder="Search universities"
        value={search}
        onChangeText={handleSearch}
        />
        {/* Filter chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow}>
          {filters.map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.filterChip, activeFilter === f && styles.activeChip]}
              onPress={() => applyFilter(f)}
              >
                <Text style={[styles.chipText, activeFilter === f && styles.activeChipText]}>{f}</Text>
              </TouchableOpacity>
          ))}
    </ScrollView>

    {/* University cards */}
     {filtered.map((uni) => (
        <View key={uni.id} style={[styles.card, Platform.OS === "web" && styles.webShadow]}>
         
          <Text style={styles.name}>{uni.name}</Text>
          <Text style={styles.location}>{uni.isPublic ? "(Public)" : "(Private)"}</Text>

          <Text style={styles.location}>{uni.location}</Text>
          <Text style={styles.rating}>⭐ {uni.rating}</Text>
        </View>
      ))}
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#f9f9f9" },
  searchBar: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  filterRow: { flexDirection: "row", marginBottom: 16 },
  filterChip: {
    backgroundColor: "#eee",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  activeChip: { backgroundColor: "#007bff" },
  chipText: { color: "#333", fontSize: 14 },
  activeChipText: { color: "#fff" },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    ...Platform.select({
      ios: { shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
      android: { elevation: 3 },
    }),
  },
  webShadow: { boxShadow: "0px 2px 4px rgba(0,0,0,0.1)" },
  name: { fontSize: 18, fontWeight: "bold" },
  location: { fontSize: 14, color: "#555", marginVertical: 4 },
  rating: { fontSize: 14, fontWeight: "600", color: "#333" },
});