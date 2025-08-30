import React, { useState, useEffect } from "react";
import { Ionicons, Feather, MaterialIcons } from "@expo/vector-icons";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Alert,
} from "react-native";
import { db } from "../config/firebaseConfig";
import { collection, getDocs } from "firebase/firestore";

type University = {
  id: string;
  name: string;
  isPublic: boolean;
  rating: number;
  location: string;
  population: number;
  total_lecturers: number;
  graduation_times: number;
};

const { width } = Dimensions.get("window");

export default function Compare() {
  const [universities, setUniversities] = useState<University[]>([]);
  const [filtered, setFiltered] = useState<University[]>([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<University[]>([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "universities"));
        const uniList: University[] = [];
        querySnapshot.forEach((doc) => {
          uniList.push({ id: doc.id, ...doc.data() } as University);
        });
        setUniversities(uniList);
      } catch (error) {
        console.error("Error fetching universities:", error);
        Alert.alert("Error", "Failed to load universities. Please try again.");
      }
    };
    fetchData();
  }, []);

  const handleSearch = (text: string) => {
    setSearch(text);
    if (text.trim() === "") {
      setFiltered([]);
      return;
    }
    const searchFiltered = universities.filter((u) =>
      u.name.toLowerCase().includes(text.toLowerCase())
    );
    setFiltered(searchFiltered);
  };

  const addToCompare = (uni: University) => {
    if (selected.length >= 4) {
      Alert.alert("Maximum Reached", "You can compare up to 4 universities at once.");
      return;
    }
    
    if (!selected.some((s) => s.id === uni.id)) {
      setSelected([...selected, uni]);
    }
    setSearch("");
    setFiltered([]);
    setIsSearchFocused(false);
  };

  const removeFromCompare = (id: string) => {
    setSelected(selected.filter((s) => s.id !== id));
  };

  const clearAll = () => {
    if (selected.length > 0) {
      Alert.alert(
        "Clear All",
        "Are you sure you want to remove all universities from comparison?",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Clear All", onPress: () => setSelected([]) }
        ]
      );
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.headerIcons}>
            <Ionicons name="school" size={24} color="white" />
            <Text style={styles.headerLogoText}>EduKenya</Text>
          </View>
          <Feather name="bell" size={24} color="white" />
        </View>
        <Text style={styles.headerTitle}>Compare Universities</Text>
        <Text style={styles.subTitle}>
          Search and add up to 4 universities to compare side by side.
        </Text>

        {/* Search */}
        <View style={[styles.searchContainer, isSearchFocused && styles.searchFocused]}>
          <Ionicons name="search" size={20} color="#64748b" style={styles.searchIcon} />
          <TextInput
            style={styles.search}
            placeholder="Search universities"
            placeholderTextColor="#64748b"
            value={search}
            onChangeText={handleSearch}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch("")}>
              <Ionicons name="close-circle" size={20} color="#64748b" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Search results */}
      {filtered.length > 0 && (
        <View style={styles.resultsContainer}>
          <ScrollView 
            style={styles.resultsScroll}
            keyboardShouldPersistTaps="handled"
          >
            {filtered.map((u) => (
              <TouchableOpacity
                key={u.id}
                style={styles.resultItem}
                onPress={() => addToCompare(u)}
              >
                <Text style={styles.resultText}>{u.name}</Text>
                <Ionicons name="add-circle" size={20} color="#1E3A8A" />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Selected universities count */}
      {selected.length > 0 && (
        <View style={styles.selectedHeader}>
         <Text style={styles.selectedCount}>
            {`Comparing ${selected.length} ${
              selected.length === 1 ? "university" : "universities"
            }`}
          </Text>
          <TouchableOpacity onPress={clearAll} style={styles.clearButton}>
            <Text style={styles.clearAllText}>Clear All</Text>
            <MaterialIcons name="clear" size={16} color="#ef4444" />
          </TouchableOpacity>
        </View>
      )}

      {/* Comparison Cards */}
      {selected.length > 0 ? (
        <ScrollView 
          style={styles.cardsContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.cardList}>
            {selected.map((u) => (
              <View key={u.id} style={styles.card}>
                {/* Header Row */}
                <View style={styles.cardHeader}>
                  <View style={styles.cardTitleContainer}>
                    <Text style={styles.cardTitle} numberOfLines={1}>{u.name}</Text>
                    <View
                      style={[
                        styles.badge,
                        { backgroundColor: u.isPublic ? "#22c55e" : "#f97316" },
                      ]}
                    >
                      <Text style={styles.badgeText}>
                        {u.isPublic ? "Public" : "Private"}
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity 
                    onPress={() => removeFromCompare(u.id)}
                    style={styles.removeButton}
                  >
                    <Ionicons name="close-circle" size={24} color="#b91c1c" />
                  </TouchableOpacity>
                </View>

                {/* Stats Grid */}
                <View style={styles.statsGrid}>
                  <View style={styles.statItem}>
                    <View style={styles.statIconContainer}>
                      <Ionicons name="location" size={16} color="#1E3A8A" />
                    </View>
                    <View>
                      <Text style={styles.label}>Location</Text>
                      <Text style={styles.value}>{u.location}</Text>
                    </View>
                  </View>

                  <View style={styles.statItem}>
                    <View style={styles.statIconContainer}>
                      <Ionicons name="people" size={16} color="#1E3A8A" />
                    </View>
                    <View>
                      <Text style={styles.label}>Population</Text>
                      <Text style={styles.value}>{u.population.toLocaleString()}</Text>
                    </View>
                  </View>

                  <View style={styles.statItem}>
                    <View style={styles.statIconContainer}>
                      <Ionicons name="person" size={16} color="#1E3A8A" />
                    </View>
                    <View>
                      <Text style={styles.label}>Lecturers</Text>
                      <Text style={styles.value}>{u.total_lecturers.toLocaleString()}</Text>
                    </View>
                  </View>

                  <View style={styles.statItem}>
                    <View style={styles.statIconContainer}>
                      <Ionicons name="school" size={16} color="#1E3A8A" />
                    </View>
                    <View>
                      <Text style={styles.label}>Graduations / year</Text>
                      <Text style={styles.value}>{u.graduation_times}</Text>
                    </View>
                  </View>
                </View>

                {/* Rating */}
                <View style={styles.ratingContainer}>
                  <Text style={styles.ratingLabel}>Rating:</Text>
                  <View style={styles.ratingStars}>
                    {[...Array(5)].map((_, i) => (
                      <Ionicons
                        key={i}
                        name={i < Math.floor(u.rating) ? "star" : "star-outline"}
                        size={16}
                        color="#f59e0b"
                      />
                    ))}
                  </View>
                  <Text style={styles.ratingText}>({u.rating.toFixed(1)})</Text>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      ) : (
        <View style={styles.placeholderContainer}>
          <Ionicons name="options" size={60} color="#cbd5e1" />
          <Text style={styles.placeholderText}>
            Search for universities above to start comparing
          </Text>
          <Text style={styles.placeholderSubtext}>
            You can compare up to 4 universities at once
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#f8fafc" 
  },
  header: {
    backgroundColor: "#1E3A8A",
    paddingVertical: 30,
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    alignItems: "center",
  },
  headerIcons: { 
    flexDirection: "row", 
    alignItems: "center" 
  },
  headerLogoText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 8,
  },
  headerTitle: { 
    fontSize: 24, 
    fontWeight: "700", 
    color: "white",
    marginBottom: 5,
  },
  subTitle: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.9)",
    marginBottom: 15,
    lineHeight: 20,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 50,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  searchFocused: {
    borderWidth: 1,
    borderColor: "#1E3A8A",
  },
  searchIcon: {
    marginRight: 10,
  },
  search: {
    flex: 1,
    fontSize: 16,
    color: "#0f172a",
    paddingVertical: 0,
  },
  resultsContainer: {
    position: "absolute",
    top: 220,
    left: 20,
    right: 20,
    backgroundColor: "white",
    borderRadius: 12,
    maxHeight: 200,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 5,
    zIndex: 10,
  },
  resultsScroll: {
    borderRadius: 12,
  },
  resultItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  resultText: {
    fontSize: 15,
    color: "#334155",
    flex: 1,
    marginRight: 10,
  },
  selectedHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "#eff6ff",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 10,
  },
  selectedCount: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E3A8A",
  },
  clearButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  clearAllText: {
    fontSize: 14,
    color: "#ef4444",
    fontWeight: "500",
    marginRight: 4,
  },
  cardsContainer: {
    flex: 1,
    marginTop: 10,
  },
  cardList: { 
    padding: 16,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  cardTitleContainer: {
    flex: 1,
    marginRight: 10,
  },
  cardTitle: { 
    fontSize: 18, 
    fontWeight: "700", 
    color: "#1E3A8A",
    marginBottom: 8,
  },
  badge: {
    alignSelf: "flex-start",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  badgeText: { 
    color: "white", 
    fontSize: 12, 
    fontWeight: "600" 
  },
  removeButton: {
    padding: 4,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    width: (width - 72) / 2,
    marginBottom: 16,
  },
  statIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#eff6ff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  label: { 
    fontSize: 12, 
    color: "#6b7280",
    marginBottom: 2,
  },
  value: { 
    fontSize: 16, 
    fontWeight: "600", 
    color: "#1f2937" 
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#f3f4f6",
    paddingTop: 16,
  },
  ratingLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4b5563",
    marginRight: 8,
  },
  ratingStars: {
    flexDirection: "row",
    marginRight: 8,
  },
  ratingText: {
    fontSize: 14,
    color: "#6b7280",
  },
  placeholderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  placeholderText: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: "600",
    color: "#4b5563",
    textAlign: "center",
    lineHeight: 24,
  },
  placeholderSubtext: {
    marginTop: 8,
    fontSize: 14,
    color: "#9ca3af",
    textAlign: "center",
  },
});