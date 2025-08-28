import React, { useState, useEffect } from "react";
import { Ionicons, Feather } from "@expo/vector-icons";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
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
          const data = doc.data();
          uniList.push({
            id: doc.id,
            name: data.name || "Unknown",
            isPublic: data.isPublic ?? false,
            rating: data.rating ?? 0,
            location: data.location || "N/A",
            population: data.population ?? 0,
            total_lecturers: data.total_lecturers ?? 0,
            graduation_times: data.graduation_times ?? 0,
          });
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

  // Format large numbers with commas
    const formatNumber = (num?: number) => {
      if (num == null || isNaN(num)) return "-";
      return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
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
            Comparing {selected.length} university{selected.length !== 1 ? 'ies' : ''}
          </Text>
          <TouchableOpacity onPress={clearAll}>
            <Text style={styles.clearAllText}>Clear All</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Comparison Table */}
      {selected.length > 0 ? (
        <View style={styles.tableWrapper}>
          <ScrollView horizontal showsHorizontalScrollIndicator={true}>
            <View>
              {/* Table Header */}
              <View style={[styles.row, styles.headerRow]}>
                <View style={[styles.cell, styles.headerCell, {width: 80}]}>
                  <Text style={styles.headerCellText}>Remove</Text>
                </View>
                <View style={[styles.cell, styles.headerCell, {width: 180}]}>
                  <Text style={styles.headerCellText}>Name</Text>
                </View>
                <View style={[styles.cell, styles.headerCell, {width: 100}]}>
                  <Text style={styles.headerCellText}>Type</Text>
                </View>
                <View style={[styles.cell, styles.headerCell, {width: 150}]}>
                  <Text style={styles.headerCellText}>Location</Text>
                </View>
                <View style={[styles.cell, styles.headerCell, {width: 120}]}>
                  <Text style={styles.headerCellText}>Population</Text>
                </View>
                <View style={[styles.cell, styles.headerCell, {width: 120}]}>
                  <Text style={styles.headerCellText}>Lecturers</Text>
                </View>
                <View style={[styles.cell, styles.headerCell, {width: 140}]}>
                  <Text style={styles.headerCellText}>Graduation/yr</Text>
                </View>
              </View>

              {/* Table Rows */}
              {selected.map((u) => (
                <View key={u.id} style={styles.row}>
                  {/* Remove Button */}
                  <View style={[styles.cell, {width: 70, justifyContent: 'center'}]}>
                    <TouchableOpacity
                      style={styles.removeButton}
                      onPress={() => removeFromCompare(u.id)}
                    >
                      <Ionicons name="close-circle" size={24} color="#b91c1c" />
                    </TouchableOpacity>
                  </View>

                  <View style={[styles.cell, {width: 180}]}>
                    <Text style={styles.dataText} numberOfLines={2}>{u.name}</Text>
                  </View>
                  <View style={[styles.cell, {width: 100}]}>
                    <Text style={styles.dataText}>{u.isPublic ? "Public" : "Private"}</Text>
                  </View>
                  <View style={[styles.cell, {width: 150}]}>
                    <Text style={styles.dataText}>{u.location}</Text>
                  </View>
                  <View style={[styles.cell, {width: 120}]}>
                    <Text style={styles.dataText}>{formatNumber(u.population)}</Text>
                  </View>
                  <View style={[styles.cell, {width: 120}]}>
                    <Text style={styles.dataText}>{formatNumber(u.total_lecturers)}</Text>
                  </View>
                  <View style={[styles.cell, {width: 140}]}>
                    <Text style={styles.dataText}>{formatNumber(u.graduation_times)}</Text>
                  </View>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>
      ) : (
        <View style={styles.placeholderContainer}>
          <Ionicons name="options" size={60} color="#cbd5e1" />
          <Text style={styles.placeholderText}>
            Search for universities above to start comparing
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
    paddingVertical: 35,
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
  clearAllText: {
    fontSize: 14,
    color: "#ef4444",
    fontWeight: "500",
  },
  tableWrapper: {
    flex: 1,
    marginTop: 20,
    borderRadius: 8,
    backgroundColor: "#fff",
    marginHorizontal: 10,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    overflow: 'hidden',
  },
  row: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  headerRow: {
    backgroundColor: "#1E3A8A",
  },
  cell: {
    padding: 12,
    justifyContent: 'center',
    minHeight: 60,
  },
  headerCell: {
    paddingVertical: 15,
  },
  headerCellText: {
    color: "white",
    fontWeight: "700",
    textAlign: 'center',
  },
  dataText: {
    textAlign: 'center',
    color: "#334155",
    fontSize: 14,
  },
  removeButton: {
    alignItems: 'center',
    justifyContent: 'center',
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
    color: "#64748b",
    textAlign: "center",
    lineHeight: 24,
  },
});