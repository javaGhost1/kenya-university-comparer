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
  const [selected, setSelected] = useState<University[]>([]); // compare list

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
    // Clear search + hide filtered results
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

        {/* Search */}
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

      {/* Comparison Table */}
      {selected.length > 0 && (
        <View style={styles.tableContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View>
              {/* Table Header */}
              <View style={[styles.row, styles.headerRow]}>
                <Text style={[styles.cell, styles.headerCell]}>
                  Remove
                </Text>
                <Text style={[styles.cell, styles.headerCell]}>
                  Name
                </Text>
                <Text style={[styles.cell, styles.headerCell]}>
                  Type
                </Text>
                <Text style={[styles.cell, styles.headerCell]}>
                  Location
                </Text>
                <Text style={[styles.cell, styles.headerCell]}>
                  Poupulation
                </Text>
                <Text style={[styles.cell, styles.headerCell]}>
                  Lecturers
                </Text>
                <Text style={[styles.cell, styles.headerCell]}>
                  Graduation/yr
                </Text>
              </View>

              {/* Table Rows */}
              {selected.map((u) => (
                <View key={u.id} style={styles.row}>
                  {/* Remove Button */}
                  <TouchableOpacity
                    style={[styles.cell, styles.removeCell, { flex: 1 }]}
                    onPress={() => removeFromCompare(u.id)}
                  >
                    <Text style={styles.removeText}>✕</Text>
                  </TouchableOpacity>

                  <Text style={[styles.cell, { flex: 3 }]}>{u.name}</Text>
                  <Text style={[styles.cell, { flex: 2 }]}>
                    {u.isPublic ? "Public" : "Private"}
                  </Text>
                  <Text style={[styles.cell, { flex: 3 }]}>{u.location}</Text>
                  <Text style={[styles.cell, { flex: 1 }]}>{u.population}</Text>
                  <Text style={[styles.cell, { flex: 1 }]}>{u.total_lecturers}</Text>
                  <Text style={[styles.cell, { flex: 1 }]}>{u.graduation_times}</Text>
                
                </View>
              ))}
            </View>
          </ScrollView>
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
  tableContainer: {
    marginTop: 20,
    borderRadius: 8,
    backgroundColor: "#fff",
    padding: 10,
    elevation: 3,
  },
  row: {
    flexDirection: "row",
    marginBottom: 10,
  },
  cell: {
    textAlign: "center",
    padding: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  headerRow: {
    backgroundColor: "#1E3A8A",
  },
 headerCell: {
  fontWeight: "700",
  color: "white",
  textAlign: "center",
  borderWidth: 1,
  borderColor: "#ddd",
  padding: 8,
  minWidth: 120, // match row cells
},
  removeCell: {
    backgroundColor: "#fee2e2",
  },
  removeText: {
    color: "#b91c1c",
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
});
