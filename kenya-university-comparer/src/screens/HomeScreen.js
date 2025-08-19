import { View, Text, TextInput, StyleSheet, Image, ScrollView } from "react-native";
import { colors } from "../theme/colors";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 50 }}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Kenya University Comparer</Text>
        <Text style={styles.subtitle}>Choose your future, powered by .ke</Text>
        <TextInput
          style={styles.search}
          placeholder="Search for a course"
          placeholderTextColor={colors.gray}
        />
      </View>

      {/* Verified Universities */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Verified University Profiles</Text>
        <View style={styles.cardRow}>
          <View style={styles.card}>
            <Image
              source={{ uri: "https://upload.wikimedia.org/wikipedia/commons/5/58/Universityofnairobi.jpg" }}
              style={styles.cardImage}
            />
            <Text style={styles.cardTitle}>University of Nairobi</Text>
            <Text style={styles.cardSubtitle}>uoa.ac.ke</Text>
          </View>

          <View style={styles.card}>
            <Image
              source={{ uri: "https://upload.wikimedia.org/wikipedia/commons/e/e7/Kenyatta_University_Entrance.jpg" }}
              style={styles.cardImage}
            />
            <Text style={styles.cardTitle}>Kenyatta University</Text>
            <Text style={styles.cardSubtitle}>ku.ac.ke</Text>
          </View>
        </View>
      </View>

      {/* Comparison Tool Preview */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Side-by-Side Comparison Tool</Text>
        <View style={styles.cardRow}>
          <View style={styles.compareCard}>
            <Text style={styles.cardTitle}>University of Nairobi</Text>
            <Text style={styles.metric}>Ksh 26,000–28,500 per year</Text>
            <Text style={styles.cardSubtitle}>Graduation Rate</Text>
          </View>

          <Text style={styles.vs}>VS</Text>

          <View style={styles.compareCard}>
            <Text style={styles.cardTitle}>Kenyatta University</Text>
            <Text style={styles.metric}>Ksh 16,000–25,000 per year</Text>
            <Text style={styles.cardSubtitle}>Accreditation 60%</Text>
          </View>
        </View>
      </View>

      {/* Course Finder */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Course Finder</Text>
        <TextInput
          style={styles.search}
          placeholder="BSc Computer Science"
          placeholderTextColor={colors.gray}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
 header: {
    backgroundColor: colors.primary,
    padding: 20,
    height: 200, // taller so the curve is visible
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    justifyContent: "center",
    },
  title: { fontSize: 22, fontWeight: "bold", color: "white", marginBottom: 4 },
  subtitle: { fontSize: 14, color: "white", marginBottom: 16 },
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
  section: { marginTop: 20, paddingHorizontal: 16 },
  sectionTitle: { fontSize: 18, fontWeight: "600", color: colors.text, marginBottom: 12 },
  cardRow: { flexDirection: "row", justifyContent: "space-between" },
  card: {
    flex: 1,
    backgroundColor: colors.lightGray,
    borderRadius: 12,
    padding: 10,
    marginRight: 10,
  },
  compareCard: {
    flex: 1,
    backgroundColor: colors.lightGray,
    borderRadius: 12,
    padding: 14,
    marginRight: 10,
    alignItems: "center",
  },
  cardImage: { width: "100%", height: 100, borderRadius: 8, marginBottom: 8 },
  cardTitle: { fontSize: 14, fontWeight: "600", color: colors.text },
  cardSubtitle: { fontSize: 12, color: colors.gray },
  metric: { fontSize: 18, fontWeight: "bold", marginVertical: 6, color: colors.primary },
  vs: { alignSelf: "center", fontWeight: "bold", fontSize: 16, marginHorizontal: 8 },
});
