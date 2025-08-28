import React, { useState, useEffect } from "react";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialIcons, Feather } from "@expo/vector-icons";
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

  const textColors = [ "#28a745"]; // blue, green, black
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
        <View style={styles.headerTop}>
                  <View style={styles.headerIcons}>
                    <Ionicons name="school" size={24} color="white" />
                    <Text style={styles.headerLogoText}>EduKenya</Text>
                  </View>
                  <Feather name="bell" size={24} color="white" />
                </View>
        <Text style={styles.headerTitle}>2025 Best Value Universities in Kenya</Text>
        <Text style={styles.subTitle}>Explore the best schools in your area based on rigorous analysis of key statistics and millions of reviews from students and parents using data from the Kenya. Department of Education. </Text>
       {/* Search Bar */}
        <TextInput
          style={styles.search}
          placeholder="Search universities"
          value={search}
          onChangeText={handleSearch}
        />
        <View style={styles.headerGraphics}>
          <View style={styles.graphicCircle}></View>
          <View style={styles.graphicSquare}></View>
          <View style={styles.graphicTriangle}></View>
        </View>
      </View>

     

      {/* Filter chips */}
     <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ justifyContent: "center", flexGrow: 1 }}
        style={styles.filterRow}
      >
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
      <View style={styles.infoSec}>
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
            <Text style={styles.name}>
              {uni.name}{" "}
              {uni.isVerified && (
                <MaterialIcons name="verified" size={16} style={[styles.inlineIcon, { color: textColors[index % textColors.length] }]} />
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
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {  backgroundColor: "#e5e5e5" }, // light grey
   header: {
    backgroundColor: "#1E3A8A",
    minHeight: 280,
     paddingVertical: 35,
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    overflow: 'hidden',
    
  },
    headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerLogoText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 8,
  },
  headerTitle: {
    fontSize: 24, 
    fontWeight: '700', 
    color: "white", 
    marginBottom: 4 ,
   },
   subTitle: { 
    fontSize: 14, 
    color: "rgba(255, 255, 255, 0.8)", 
    marginVertical: 19,
    lineHeight: 20,
  },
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
    headerGraphics: {
    position: 'absolute',
    right: 20,
    bottom: 20,
  },
  graphicCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    position: 'absolute',
    right: 0,
    bottom: 0,
  },
  graphicSquare: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    position: 'absolute',
    right: 45,
    bottom: 30,
    transform: [{ rotate: '15deg' }],
  },
  graphicTriangle: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 20,
    borderRightWidth: 20,
    borderBottomWidth: 35,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    position: 'absolute',
    right: 20,
    bottom: 50,
    transform: [{ rotate: '20deg' }],
  },
  infoSec: {
    padding: 20,
  }, 
  filterRow: { flexDirection: "row", marginVertical: 16, },
  filterChip: {
    backgroundColor: "#eee",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  activeChip: { backgroundColor: "#1E3A8A" },
  chipText: { color: "#333", fontSize: 14 },
  activeChipText: { color: "#fff" },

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
