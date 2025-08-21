import React, { useState, useEffect } from "react";
import { useRouter } from "expo-router";
import { useNavigation } from "@react-navigation/native";
import { Ionicons, MaterialIcons, FontAwesome } from "@expo/vector-icons";
import { View, Text, ScrollView, TextInput, Image, TouchableOpacity, StyleSheet, Platform } from "react-native";
import { db } from "../config/firebaseConfig";
import { collection, getDocs } from "firebase/firestore";

export default function Search() {
  const [universities, setUniversities] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      const querySnapshot = await getDocs(collection(db, "universities"));
      const uniList = [];
      querySnapshot.forEach((doc) => {
        uniList.push({ id: doc.id, ...doc.data() });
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

  const textColors = ["#007bff", "#28a745", "#000"]; // blue, green, black
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Ionicons key={i} name="star" size={16} color="#FFD700" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<Ionicons key={i} name="star-half" size={16} color="#FFD700" />);
      } else {
        stars.push(<Ionicons key={i} name="star-outline" size={16} color="#FFD700" />);
      }
    }
    
    return stars;
  };
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>2025 Best Value Universities in Kenya</Text>
        <Text style={styles.subTitle}>Explore the best schools in your area based on rigorous analysis of key statistics and millions of reviews from students and parents using data from the Kenya. Department of Education. </Text>
       {/* Search Bar */}
        <TextInput
          style={styles.search}
          placeholder="Search universities"
          value={search}
          onChangeText={handleSearch}
        />
      </View>

     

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
      {filtered.map((uni, index) => (
        <TouchableOpacity 
          key={uni.id} 
          onPress={() => router.push({
              pathname: "/university/[id]",
              params: { id: uni.id, ...uni }  // pass uni object as params
            })}
          style={[styles.card, Platform.OS === "web" && styles.webShadow]} // ✅ move style here
        >
          <View style={styles.cardLeft}>
            <Text style={[styles.name, { color: textColors[index % textColors.length] }]}>
              {uni.name}{" "}
              {uni.isVerified && (
                <MaterialIcons name="verified" size={16} style={styles.inlineIcon} />
              )}
            </Text>

            <Text style={styles.location}>
              <Ionicons name="location" size={16} color="#666" /> {uni.location} ·{" "}
              {uni.isPublic ? "Public School" : "Private School"}{" "}
              {renderStars(uni.rating)} {uni.rating}
            </Text>

            <Text numberOfLines={2} style={styles.description}>
              {uni.bio || "No description available."}
            </Text>
          </View>

          {uni.logo && (
            <Image source={{ uri: uni.logo }} style={styles.cardImage} />
          )}
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#e5e5e5" }, // light grey
  header: {  
    backgroundColor: "#1A3D2D", justifyContent:"space-evenly",
    minHeight: 280, padding: 16, borderRadius: 10, 
    marginBottom: 12 }, // green header
  headerTitle: { color: "#fff", fontSize: 24, fontWeight: "500" },
 subTitle: {color: "#fff", paddingVertical: 10, fontSize:14},
   search: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    elevation: 3, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  filterRow: { flexDirection: "row", marginBottom: 16 },
  filterChip: {
    backgroundColor: "#eee",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  activeChip: { backgroundColor:"#1A3D2D" },
  chipText: { color: "#333", fontSize: 14 },
  activeChipText: { color: "#fff" },
  // card: {
  //   backgroundColor: "#fff",
  //   padding: 16,
  //   borderRadius: 10,
  //   marginBottom: 12,
  //   ...Platform.select({
  //     ios: { shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  //     android: { elevation: 3 },
  //   }),
  // },
  card: {
  flexDirection: "row",
  backgroundColor: "#fff",
  padding: 16,
  borderRadius: 10,
  marginBottom: 12,
  alignItems: "center",
  justifyContent: "space-between",
  ...Platform.select({
    ios: { shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
    android: { elevation: 3 },
  }),
},
cardLeft: { flex: 1, paddingRight: 10 },
cardImage: { width: 80, height: 80, borderRadius: 8 },
description: { fontSize: 13, color: "#555", marginTop: 6 },
grade: { fontSize: 14, fontWeight: "600", color: "#333", marginVertical: 4 },
  webShadow: { boxShadow: "0px 2px 4px rgba(0,0,0,0.1)" },
  name: { fontSize: 18, fontWeight: "bold" },
  location: { fontSize: 14, color: "#555", marginVertical: 4 },
  rating: { fontSize: 14, fontWeight: "600", color: "#333" },
});
