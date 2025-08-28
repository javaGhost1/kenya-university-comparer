import React, { useState, useEffect } from "react";
import { Ionicons, Feather } from "@expo/vector-icons";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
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

export default function Compare() {
  const [universities, setUniversities] = useState<University[]>([]);
  const [filtered, setFiltered] = useState<University[]>([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<University[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const querySnapshot = await getDocs(collection(db, "universities"));
      const uniList: University[] = [];
      querySnapshot.forEach((doc) => {
        uniList.push({ id: doc.id, ...doc.data() } as University);
      });
      setUniversities(uniList);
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
    if (!selected.some((s) => s.id === uni.id)) {
      setSelected([...selected, uni]);
    }
    setSearch("");
    setFiltered([]);
  };

  const removeFromCompare = (id: string) => {
    setSelected(selected.filter((s) => s.id !== id));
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
        <Text style={styles.headerTitle}>Compare Universities</Text>
        <Text style={styles.subTitle}>
          Search and add universities below to compare side by side.
        </Text>

        <TextInput
          style={styles.search}
          placeholder="Search universities"
          value={search}
          onChangeText={handleSearch}
        />
      </View>

      {/* Search results */}
      {filtered.length > 0 && (
        <View>
          {filtered.map((u) => (
            <TouchableOpacity
              key={u.id}
              style={styles.resultItem}
              onPress={() => addToCompare(u)}
            >
              <Text>{u.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Comparison Cards */}
      {selected.length > 0 && (
        <View style={styles.cardList}>
          {selected.map((u) => (
            <View key={u.id} style={styles.card}>
              {/* Header Row */}
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{u.name}</Text>
                <TouchableOpacity onPress={() => removeFromCompare(u.id)}>
                  <Text style={styles.removeText}>✕</Text>
                </TouchableOpacity>
              </View>

              {/* Badge */}
               <View
                style={[
                  styles.badge,
                  { backgroundColor: u.isPublic ? "#22c55e" : "#f97316" }, // green vs orange
                ]}
              >
                <Text style={styles.badgeText}>
                  {u.isPublic ? "Public" : "Private"}
                </Text>
              </View>

              {/* Info */}
              <View style={styles.infoGroup}>
                <Text style={styles.label}>📍 Location</Text>
                <Text style={styles.value}>{u.location}</Text>
              </View>

              <View style={styles.infoGroup}>
                <Text style={styles.label}>👥 Population</Text>
                <Text style={styles.value}>
                  {u.population.toLocaleString()}
                </Text>
              </View>

              <View style={styles.infoGroup}>
                <Text style={styles.label}>👩‍🏫 Lecturers</Text>
                <Text style={styles.value}>
                  {u.total_lecturers.toLocaleString()}
                </Text>
              </View>

              <View style={styles.infoGroup}>
                <Text style={styles.label}>🎓 Graduations / year</Text>
                <Text style={styles.value}>{u.graduation_times}</Text>
              </View>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#e5e5e5" },
  header: {
    backgroundColor: "#1E3A8A",
    minHeight: 220,
    paddingVertical: 35,
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  headerIcons: { flexDirection: "row", alignItems: "center" },
  headerLogoText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 8,
  },
  headerTitle: { fontSize: 22, fontWeight: "700", color: "white" },
  subTitle: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.8)",
    marginVertical: 10,
    lineHeight: 20,
  },
  search: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginTop: 10,
  },
  resultItem: {
    padding: 10,
    backgroundColor: "white",
    marginBottom: 6,
    borderRadius: 6,
    elevation: 1,
  },
  cardList: { marginTop: 20, padding: 10 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  cardTitle: { fontSize: 18, fontWeight: "700", color: "#1E3A8A" },
  removeText: { color: "#b91c1c", fontSize: 16, fontWeight: "700" },
  badge: {
    alignSelf: "flex-start",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginBottom: 12,
  },
  badgeText: { color: "white", fontSize: 12, fontWeight: "600" },
  infoGroup: { marginBottom: 8 },
  label: { fontSize: 14, color: "#6b7280" },
  value: { fontSize: 16, fontWeight: "600", color: "#111" },
});
