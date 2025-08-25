import React, { useState, useEffect } from "react";
// import { useRouter } from "expo-router";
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
};

export default function Compare() {
  const [universities, setUniversities] = useState<University[]>([]);
  const [filtered, setFiltered] = useState<University[]>([]);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [selected, setSelected] = useState<University[]>([]); // compare list
//   const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      const querySnapshot = await getDocs(collection(db, "universities"));
      const uniList: any[] = [];
      querySnapshot.forEach((doc) => {
        uniList.push({ id: doc.id, ...doc.data() });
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

  const addToCompare = (uni: any) => {
    if (!selected.some((s) => s.id === uni.id)) {
      setSelected([...selected, uni]);
    }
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


      {/* University list */}
      {/* this shd be an empty listat first */}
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
          <Text style={[styles.cell, styles.headerCell]}>Remove</Text>
          <Text style={[styles.cell, styles.headerCell]}>Name</Text>
          <Text style={[styles.cell, styles.headerCell]}>Type</Text>
          <Text style={[styles.cell, styles.headerCell]}>Location</Text>
          <Text style={[styles.cell, styles.headerCell]}>Rating</Text>
        </View>

        {/* Table Rows */}
        {selected.map((u) => (
          <View key={u.id} style={styles.row}>
            {/* Remove Button */}
            <TouchableOpacity
              style={[styles.cell, styles.removeCell]}
              onPress={() => removeFromCompare(u.id)}
            >
              <Text style={styles.removeText}>✕</Text>
            </TouchableOpacity>

            <Text style={styles.cell}>{u.name}</Text>
            <Text style={styles.cell}>{u.isPublic ? "Public" : "Private"}</Text>
            <Text style={styles.cell}>{u.location}</Text>
            <Text style={styles.cell}>{u.rating}</Text>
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
  filterRow: { flexDirection: "row", marginVertical: 16 },
  filterChip: {
    backgroundColor: "#eee",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  activeChip: { backgroundColor: "#1E3A8A" },
  chipText: { color: "#333" },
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
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: { elevation: 3 },
    }),
  },
uniCard: {
  backgroundColor: "#f9f9f9",
  padding: 14,
  borderRadius: 10,
  marginBottom: 12,
  borderWidth: 1,
  borderColor: "#ddd",
},
uniName: {
  fontSize: 18,
  fontWeight: "700",
  marginBottom: 6,
  color: "#1E3A8A",
},
uniDetail: {
  fontSize: 14,
  color: "#444",
  marginBottom: 4,
},
removeBtn: {
  alignSelf: "flex-end",
  marginBottom: 6,
  paddingVertical: 4,
  paddingHorizontal: 8,
  borderRadius: 6,
  backgroundColor: "#fee2e2",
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
    minWidth: 120,
    textAlign: "center",
    padding: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
// tableContainer: {
//   margin: 16,
//   borderRadius: 10,
//   backgroundColor: "#fff",
//   padding: 10,
//   elevation: 3,
// },
// row: {
//   flexDirection: "row",
// },
headerRow: {
  backgroundColor: "#1E3A8A",
},
// cell: {
//   minWidth: 120,  // Ensures scroll works when many columns
//   padding: 10,
//   borderWidth: 1,
//   borderColor: "#ddd",
//   textAlign: "center",
// },
headerCell: {
  fontWeight: "700",
  color: "white",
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

  cardLeft: { flex: 1 },
  name: { fontSize: 16, fontWeight: "600" },
  location: { fontSize: 14, color: "#555" },
  rating: { fontSize: 14, color: "#333" },
  table: { backgroundColor: "#fff", margin: 16, borderRadius: 10, padding: 12 },
  tableTitle: { fontSize: 18, fontWeight: "700", marginBottom: 8 },
  tableRow: { flexDirection: "row", marginBottom: 6 },
  tableCellHeader: { width: 100, fontWeight: "700" },
  tableCell: { width: 120, textAlign: "center" },
}); 